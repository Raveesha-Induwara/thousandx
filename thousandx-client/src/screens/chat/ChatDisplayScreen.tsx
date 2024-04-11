import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Alert,
  ActivityIndicator,
} from 'react-native';
import {getDatabase, ref, onValue, remove} from 'firebase/database';
import {useNavigation} from '@react-navigation/native';
import {Colors} from '../../utils/Colors';
import {useUser} from '@sezenta/react-native-connection';

const ChatDisplayScreen = () => {
  const [chats, setChats] = useState([]);
  const navigation = useNavigation();
  const [loading, setLoading] = useState(true); // Loading state
  const user = useUser();
  console.log(user, '-----------------------------');
  useEffect(() => {
    // Fetch chats for the current user from Firebase
    const currentUser = 'user1'; // Replace 'user1' with the current user's ID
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
      } else {
        setChats([]);
      }
      setLoading(false); // Set loading to false when chats are loaded
    });
  }, []);

  const navigateToChat = otherUserId => {
    navigation.navigate('ChatScreen', {
      currentUser: 'user1',
      otherUser: otherUserId,
    });
  };

  const deleteChat = otherUserId => {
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
            const currentUser = 'user1'; // Replace 'user1' with the current user's ID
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

  const renderChatItem = ({item}) => (
    <TouchableOpacity
      onPress={() => navigateToChat(item.id)}
      onLongPress={() => deleteChat(item.id)}>
      <View style={styles.chatItem}>
        <Text style={styles.chatItemText}>{item.id}</Text>
        {/* You can display additional information about the chat, such as the last message */}
      </View>
    </TouchableOpacity>
  );

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={Colors.PrimaryBlack} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={chats}
        renderItem={renderChatItem}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.chatList}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF', // Background color white
    paddingTop: 70, // Top padding for the whole screen
    paddingHorizontal: 10, // Horizontal padding for the whole screen
  },
  chatList: {
    paddingBottom: 10, // Bottom padding for the chat list
  },
  chatItem: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    marginBottom: 10,
    borderRadius: 10,
    elevation: 2,
    borderWidth: 1, // Add grey border
    borderColor: '#CCCCCC', // Grey border color
  },
  chatItemText: {
    fontSize: 16,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default ChatDisplayScreen;
