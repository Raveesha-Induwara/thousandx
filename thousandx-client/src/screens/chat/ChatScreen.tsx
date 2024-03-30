import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  StatusBar,
  ActivityIndicator,
} from 'react-native';
import {initializeApp} from 'firebase/app';
import {getDatabase, ref, onValue, push, off, get} from 'firebase/database';
import EvilIcons from 'react-native-vector-icons/EvilIcons';
import {Colors} from '../../utils/Colors';

interface Message {
  text: string;
  timestamp: number;
  senderId: string; // Unique identifier for the sender
  receiverId: string; // Unique identifier for the receiver
}

// Firebase configuration
const firebaseConfig = {
  apiKey: 'AIzaSyD0Hx2Jdq2rwJPNTmqj-peYA5eq1Vgoj14',
  authDomain: 'x-79e48.firebaseapp.com',
  projectId: 'x-79e48',
  storageBucket: 'https://x-79e48-default-rtdb.firebaseio.com/',
  messagingSenderId: '1011387127027',
  appId: '1:1018711180026:android:5cf1fa11cdb18746b5bf43',
  measurementId: 'G-MZQPK0DW8R', // Optional
};

const firebaseApp = initializeApp(firebaseConfig);

const ChatScreen = ({route}) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [messageInput, setMessageInput] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const currentUser = 'user2'; // Replace 'user1' with the current user's ID
    const otherUser = route.params.otherUser; // Replace 'user3' with the other user's ID

    const chatId1 = `${currentUser}/${otherUser}`;
    const chatId2 = `${otherUser}/${currentUser}`;

    const messagesRef1 = ref(getDatabase(firebaseApp), `messages/${chatId1}`);
    const messagesRef2 = ref(getDatabase(firebaseApp), ` messages/${chatId2}`);

    const onMessage = (snapshot: any) => {
      if (snapshot.val()) {
        const messageArray: Message[] = Object.values(snapshot.val());
        setMessages(messageArray);
      }
      setLoading(false); // Set loading to false when messages are loaded
    };

    onValue(messagesRef1, onMessage);
    onValue(messagesRef2, onMessage);

    return () => {
      off(messagesRef1, 'value');
      off(messagesRef2, 'value');
    };
  }, [route.params.otherUser]);

  const sendMessage = () => {
    if (messageInput.trim() !== '') {
      const currentUser = 'user2'; // Replace 'user2' with the current user's ID
      const otherUser = route.params.otherUser; // Replace 'user1' with the other user's ID

      const newMessage: Message = {
        text: messageInput,
        timestamp: new Date().getTime(),
        senderId: currentUser,
        receiverId: otherUser,
      };

      const receiverChatRef = ref(
        getDatabase(firebaseApp),
        `messages/${otherUser}/${currentUser}`,
      );

      // Check if the receiver's chat already exists
      get(receiverChatRef)
        .then(snapshot => {
          if (snapshot.exists()) {
            // If receiver's chat exists, push the message to the existing node
            push(receiverChatRef, newMessage)
              .then(() => {
                setMessageInput('');
              })
              .catch(error => {
                console.error('Error sending message:', error);
              });
          } else {
            // If receiver's chat doesn't exist, create a new chat node and push the message
            const senderChatRef = ref(
              getDatabase(firebaseApp),
              `messages/${currentUser}/${otherUser}`,
            );
            push(senderChatRef, newMessage)
              .then(() => {
                setMessageInput('');
              })
              .catch(error => {
                console.error('Error sending message:', error);
              });
          }
        })
        .catch(error => {
          console.error('Error checking receiver chat:', error);
        });
    }
  };

  const renderMessage = ({item}: {item: Message}) => {
    const isSentByCurrentUser = item.senderId === 'user2'; // Replace 'user1' with the current user's ID
    const messageContainerStyle = isSentByCurrentUser
      ? styles.sentMessage
      : styles.receivedMessage;

    return (
      <View style={[styles.messageContainer, messageContainerStyle]}>
        <Text className="text-primaryWhite">{item.text}</Text>
      </View>
    );
  };
  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={Colors.PrimaryBlack} />
      </View>
    );
  }

  return (
    <View className="flex-1 bg-primaryWhite">
      <StatusBar
        backgroundColor={Colors.PrimaryWhite}
        barStyle={'dark-content'}
      />
      <FlatList
        data={messages.slice().reverse()}
        renderItem={renderMessage}
        keyExtractor={(item, index) => index.toString()}
        className="pb-4 px-4"
        inverted={true}
      />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-row items-center justify-between bg-primaryWhite p-2 mb-0 border-slate-300 border-t-2">
        <TextInput
          className="flex-1 h-10 rounded-3xl border-2 px-4 bg-primaryLightGrey"
          placeholder="Type your message"
          value={messageInput}
          onChangeText={text => setMessageInput(text)}
        />
        <TouchableOpacity onPress={sendMessage}>
          <View className="w-9 items-center">
            <EvilIcons
              name="sc-telegram"
              size={35}
              color={Colors.PrimaryBlack}
            />
          </View>
        </TouchableOpacity>
      </KeyboardAvoidingView>
    </View>
  );
};

const styles = StyleSheet.create({
  messageContainer: {
    borderRadius: 8,
    padding: 8,
    marginVertical: 4,
    maxWidth: '80%',
  },
  sentMessage: {
    alignSelf: 'flex-end',
    backgroundColor: '#38A188',
  },
  receivedMessage: {
    alignSelf: 'flex-start',
    backgroundColor: '#001899',
  },

  // inputContainer: {
  //   elevation: 5,
  // },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default ChatScreen;
