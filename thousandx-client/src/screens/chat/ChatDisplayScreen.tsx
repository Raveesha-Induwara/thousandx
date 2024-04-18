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
import {useNavigation} from '@react-navigation/native';
import {Colors} from '../../utils/Colors';
import {useUser} from '@sezenta/react-native-connection';

// Define interface for chat item
interface ChatItem {
  id: string;
  messages: any; // Replace 'any' with a more specific type if possible
}

const ChatDisplayScreen = () => {
  const [chats, setChats] = useState<ChatItem[]>([]); // Specify type for chats state
  const navigation = useNavigation();
  const [loading, setLoading] = useState(true); // Loading state
  const user = useUser();
  const currentUser: string = user.phone; // The current user's ID

  useEffect(() => {
    // Fetch chats for the current user from Firebase
    const chatsRef = ref(getDatabase(), `messages/${currentUser}`); // Reference to the Firebase Realtime Database location for fetching chats of the current user
    onValue(chatsRef, snapshot => {
      if (snapshot.val()) {
        const chatsData = snapshot.val(); // Extract the data from the snapshot, representing chats for the current user
        const chatsArray = Object.keys(chatsData).map(otherUserId => ({
          id: otherUserId,
          messages: chatsData[otherUserId],
        })); // Map the chat data into an array of objects containing the user ID and corresponding messages
        setChats(chatsArray);
        console.log('----', chats);
      } else {
        setChats([]);
      }
      setLoading(false); // Set loading to false when chats are loaded
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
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
            const currentUser = user.phone; // Replace 'user1' with the current user's ID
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
