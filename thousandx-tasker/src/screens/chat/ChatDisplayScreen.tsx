import React, {useEffect, useState} from 'react';
import {
  View,
  TouchableOpacity,
  FlatList,
  Alert,
  ActivityIndicator,
} from 'react-native';
import {Text} from '../../components/rneui';
import {getDatabase, ref, onValue, remove} from 'firebase/database';
import {Colors} from '../../utils/Colors';
import {useUser} from '@sezenta/react-native-connection';
import {useNav} from '../../navigation/RootNavigation';

// Define interface for chat item
interface ChatItem {
  id: string;
  messages: any; // Replace 'any' with a more specific type if possible
}

const ChatDisplayScreen = () => {
  const [chats, setChats] = useState<ChatItem[]>([]); // Specify type for chats state
  const navigation = useNav();
  const [loading, setLoading] = useState(true); // Loading state
  const user = useUser();
  const currentUser: string = user.phone; // The current user's ID

  useEffect(() => {
    const chatsRef = ref(getDatabase(), 'messages'); // Reference to the Firebase Realtime Database location for fetching chats
    onValue(chatsRef, snapshot => {
      if (snapshot.val()) {
        const chatsData = snapshot.val(); // Extract the data from the snapshot, representing chats
        const chatsArray: ChatItem[] = [];

        // Iterate over each user's chat data
        Object.keys(chatsData).forEach(userId => {
          // Check if the current user's ID is present in the chat data of the other user
          if (userId !== currentUser && chatsData[userId][currentUser]) {
            // Construct chat item for the other user's chat
            const chatItem: ChatItem = {
              id: userId, // The other user's ID
              messages: chatsData[userId][currentUser], // Messages between the other user and the current user
            };
            // Push the chat item to the chats array
            chatsArray.push(chatItem);
          }
        });

        setChats(chatsArray);
        setLoading(false); // Set loading to false when chats are loaded
      } else {
        setChats([]);
        setLoading(false); // Set loading to false when no chats are available
      }
    });
  }, [currentUser]);

  // Function to navigate to the chat screen
  const navigateToChat = (otherUserId: string) => {
    navigation.navigate(
      'ChatScreen',
      {phone: otherUserId}, // route to the chat screen to identify the relevant receiver,
    );
  };

  // Function to delete a chat
  const deleteChat = (otherUserId: string) => {
    // Show alert confirmation before deleting the chat
    Alert.alert(
      'Delete Chat',
      'Are you sure you want to delete this chat?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Delete',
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

  // Function to render each chat item as a card
  const renderChatItem = ({item}: {item: ChatItem}) => (
    <TouchableOpacity
      onPress={() => navigateToChat(item.id)}
      onLongPress={() => deleteChat(item.id)}>
      <View className="bg-primaryWhite p-5 mb-3 rounded-lg border-gray-400 border-2 shadow-black">
        <Text>{item.id}</Text>
        {/* You can display additional information about the chat, such as the last message */}
      </View>
    </TouchableOpacity>
  );

  // Loading state UI
  if (loading) {
    return (
      <View className="flex-1 justify-center items-center">
        <ActivityIndicator size="large" color={Colors.PrimaryBlack} />
      </View>
    );
  }

  // Main UI
  return (
    <View className="flex-1 bg-primaryWhite pt-3 px-3">
      <FlatList
        data={chats}
        renderItem={renderChatItem}
        keyExtractor={item => item.id}
      />
    </View>
  );
};

export default ChatDisplayScreen;
