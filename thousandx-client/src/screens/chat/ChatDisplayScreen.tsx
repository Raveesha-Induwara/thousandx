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
  messages: any; // want to replace 'any' with a more specific type if possible
}

const ChatDisplayScreen = () => {
  const [chats, setChats] = useState<ChatItem[]>([]); // Specify type for chats state
  const navigation = useNavigation();
  const [loading, setLoading] = useState(true); // Loading state
  const user = useUser();
  console.log(user, '-----------------------------');
  useEffect(() => {
    // Fetch chats for the current user from Firebase
    const currentUser = user.phone; // Replace 'user' with the current user's ID
    const chatsRef = ref(getDatabase(), 'messages');
    onValue(chatsRef, snapshot => {
      if (snapshot.val()) {
        const chatsData = snapshot.val();
        const chatsArray = Object.keys(chatsData).map(otherUserId => ({
          id: otherUserId,
          messages: chatsData[otherUserId],
        }));
        // Check if the current user is present in any of the chats
        const userChats = chatsArray.filter(
          chat =>
            chat.id === currentUser ||
            Object.keys(chat.messages).includes(currentUser),
        );
        setChats(userChats);
        console.log(userChats); //console------------------------------------------------
      } else {
        setChats([]);
      }
      setLoading(false); // Set loading to false when chats are loaded
    });
  }, [user.phone]);

  const navigateToChat = (otherUserId: string) => {
    navigation.navigate(
      'ChatScreen',
      {currentUser: user.phone, otherUser: otherUserId}, // route to the chat screen to identify the relevant receiver and sender,
    );
  };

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

  const renderChatItem = ({item}: {item: ChatItem}) => (
    <TouchableOpacity
      onPress={() => navigateToChat(item.id)}
      onLongPress={() => deleteChat(item.id)}>
      <View className="bg-primaryWhite p-5 mb-3 rounded-lg border-2 border-gray-300">
        <Text className="text-base">{item.id}</Text>
        {/* can display additional information about the chat, such as the last message */}
      </View>
    </TouchableOpacity>
  );

  if (loading) {
    return (
      <View className="flex-1 justify-center items-center">
        <ActivityIndicator size="large" color={Colors.PrimaryBlack} />
      </View>
    );
  }

  return (
    <View className="flex-1 bg-primaryWhite pt-10 px-3">
      <FlatList
        data={chats}
        renderItem={renderChatItem}
        keyExtractor={item => item.id}
      />
    </View>
  );
};

export default ChatDisplayScreen;
