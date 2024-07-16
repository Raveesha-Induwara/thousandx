import React, {useCallback, useEffect, useState} from 'react';
import {
  View,
  TouchableOpacity,
  FlatList,
  Alert,
  ActivityIndicator,
} from 'react-native';
import {Image, ScrollView, Text} from '../../components/rneui';
import {getDatabase, ref, onValue, remove} from 'firebase/database';
import {Colors} from '../../utils/Colors';
import {useConnection, useUser} from '@sezenta/react-native-connection';
import {useNav} from '../../navigation/RootNavigation';
import {useFocusEffect} from '@react-navigation/native';
import moment from 'moment';
import {useTranslation} from 'react-i18next';

// Define interface for chat item
interface ChatItem {
  id: string;
  messages: any; // Replace 'any' with a more specific type if possible
  latestTimestamp: number; // Timestamp of the latest message
  lastMessageText: string;
  lastMessageImage: string | null;
}

interface UserInfo {
  name: string;
  profilePic: string;
}

const ChatDisplayScreen = () => {
  const {t} = useTranslation();
  const [chats, setChats] = useState<ChatItem[]>([]); // Specify type for chats state
  const [usersInfo, setUsersInfo] = useState<{[key: string]: UserInfo}>({});
  const navigation = useNav();
  const [loading, setLoading] = useState(true); // Loading state
  const user = useUser();
  const currentUser: string = user?.phone; // The current user's ID
  const connection = useConnection();

  useEffect(() => {
    const chatsRef = ref(getDatabase(), `messages/${currentUser}`); // Reference to the Firebase Realtime Database location for fetching chats
    onValue(chatsRef, snapshot => {
      if (snapshot.val()) {
        const chatsData = snapshot.val(); // Extract the data from the snapshot, representing chats
        const chatsArray: ChatItem[] = [];

        // Iterate over each chat partner's data
        Object.keys(chatsData).forEach(partnerId => {
          const messages = chatsData[partnerId];
          const latestMessage: any = Object.values(messages).sort(
            (a: any, b: any) => b.timestamp - a.timestamp,
          )[0];
          const latestTimestamp = latestMessage.timestamp;
          const lastMessageText = latestMessage.text || '';
          const lastMessageImage = latestMessage.imageUrl || null;

          const chatItem: ChatItem = {
            id: partnerId, // The chat partner's ID
            messages, // Messages between the current user and the chat partner
            latestTimestamp, // Latest message timestamp
            lastMessageText, // Last message text
            lastMessageImage, // Last message image
          };
          // Push the chat item to the chats array
          chatsArray.push(chatItem);
        });

        // Sort chats array by latest timestamp
        chatsArray.sort((a, b) => b.latestTimestamp - a.latestTimestamp);

        setChats(chatsArray);
        setLoading(false); // Set loading to false when chats are loaded
      } else {
        setChats([]);
        setLoading(false); // Set loading to false when no chats are available
      }
    });
  }, [currentUser]);

  // Function to delete a chat
  const deleteChat = (otherUserId: string) => {
    // Show alert confirmation before deleting the chat
    Alert.alert(
      t('Delete Chat'),
      t('Are you sure you want to delete this chat?'),
      [
        {
          text: t('Cancel'),
          style: 'cancel',
        },
        {
          text: t('Delete'),
          onPress: () => {
            // Delete chat from Firebase Realtime Database
            const chatRef = ref(
              getDatabase(),
              `messages/${currentUser}/${otherUserId}`,
            );
            remove(chatRef)
              .then(() => {
                console.log(
                  `Chat with user ${otherUserId} deleted successfully`,
                );
                // Update local state after successful deletion
                setChats(prevChats =>
                  prevChats.filter(chat => chat.id !== otherUserId),
                );
              })
              .catch(error => {
                console.error('Error deleting chat:', error);
              });
          },
          style: 'destructive',
        },
      ],
      {cancelable: false},
    );
  };

  // Get user name and email
  const fetchDataFromDB = useCallback(
    async (otherUserId: string) => {
      try {
        // Fetch user data from the database using otherUserId
        const res = await connection.get(
          `tasker/tasker-details/${otherUserId}`,
        ); // Use otherUserId
        // Extract user name and profile picture from the response
        const userName = `${res.data.firstName} ${
          res.data.lastName ? ` ${res.data.lastName}` : ''
        }`;
        const profilePic = res.data.profilePic;
        // Update usersInfo state with the fetched user information
        setUsersInfo(prevUsersInfo => ({
          ...prevUsersInfo,
          [otherUserId]: {name: userName || otherUserId, profilePic},
        }));
      } catch (e) {
        // Log error if fetching data fails
        console.log('Error ', e);
      }
    },
    [connection],
  );

  // Fetch data
  useFocusEffect(
    useCallback(() => {
      // Loop through each chat item to fetch user data
      chats.forEach(chat => {
        fetchDataFromDB(chat.id); // Pass the other user's ID
      });
    }, [chats, fetchDataFromDB]), // Add fetchDataFromDB to the dependency array
  );

  // Function to format the last message time
  const formatLastMessageTime = (timestamp: number) => {
    const now = moment();
    const messageTime = moment(timestamp);
    const diffDays = now.diff(messageTime, 'days');

    if (diffDays < 1) {
      return messageTime.fromNow(); // e.g., "a few seconds ago"
    } else if (diffDays === 1) {
      return 'Yesterday';
    } else {
      return messageTime.format('YYYY-MM-DD'); // e.g., "2024-05-31"
    }
  };
  // Function to navigate to the chat screen
  const navigateToChat = (item: ChatItem) => {
    navigation.navigate(
      'ChatScreen',
      {
        phone: item.id,
        name: usersInfo[item.id]?.name || item.id,
        imageUrl: usersInfo[item.id]?.profilePic,
      }, // route to the chat screen to identify the relevant receiver,header picture and name
    );
  };
  // Function to render each chat item as a card
  const renderChatItem = ({item}: {item: ChatItem}) => (
    <TouchableOpacity
      onPress={() => navigateToChat(item)}
      onLongPress={() => deleteChat(item.id)}>
      <View className="p-2 mb-1 border-b-2 border-gray-200 rounded-lg bg-primaryWhite">
        <View className="flex-row items-center justify-between">
          <View className="flex-row items-center">
            <View className="p-2 rounded-lg">
              {/* Display user profile picture */}
              {usersInfo[item.id]?.profilePic !== 'undefined' ? (
                <Image
                  source={{uri: usersInfo[item.id]?.profilePic}}
                  className="rounded-full w-12 h-12"
                />
              ) : (
                // Display default profile picture if not available
                <Image
                  source={require('../../assets/app-images/emptyProfile.jpg')}
                  className="w-12 h-12 rounded-full border-2 border-gray-500"
                />
              )}
            </View>

            <View className="flex-1 ml-3">
              <Text className="font-medium text-secondaryBlack">
                {/* Display user name */}
                {(usersInfo[item.id]?.name || item.id).length > 14
                  ? (usersInfo[item.id]?.name || item.id).substring(0, 14) +
                    '...'
                  : usersInfo[item.id]?.name || item.id}{' '}
                {/* Display the first 14 characters of the name if more than 14 characters */}
              </Text>

              {item.lastMessageImage ? (
                // Display 'Image' if the last message is an image
                <Text className="text-gray-500">Image</Text>
              ) : (
                // Display last message text or 'No message available' if no message
                <Text className="text-gray-500">
                  {item.lastMessageText
                    ? item.lastMessageText.length > 10
                      ? `${item.lastMessageText.slice(0, 10)} . . .`
                      : item.lastMessageText
                    : t('No message available')}
                </Text> // Display the first 10 characters of the message if less show the whole message
              )}
            </View>
            {/* Display time since the last message */}
            <Text className="pb-6 text-gray-500">
              {formatLastMessageTime(item.latestTimestamp)}
            </Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );

  // Loading state UI
  if (loading) {
    return (
      <View className="items-center justify-center flex-1 bg-white">
        <ActivityIndicator size="large" color={Colors.PrimaryBlue} />
        <Text className="mt-2 text-primaryBlue">{t('Loading...')}</Text>
      </View>
    );
  }

  // Main UI
  return (
    <>
      {chats.length === 0 ? (
        <View className="flex-1 justify-center bg-primaryWhite">
          <Text className="mt-2 text-sm text-center text-primaryGrey">
            {t('No chats available')}
          </Text>
        </View>
      ) : (
        <ScrollView
          className="flex-grow px-3 pt-3 bg-primaryWhite"
          showsVerticalScrollIndicator={false}>
          <FlatList
            data={chats}
            renderItem={renderChatItem}
            keyExtractor={item => item.id}
            scrollEnabled={false}
          />
        </ScrollView>
      )}
    </>
  );
};

export default ChatDisplayScreen;
