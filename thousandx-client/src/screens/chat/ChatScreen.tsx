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

interface Props {
  currentUser: string; // Current user ID
  otherUser: string; // ID of the user to chat with
}

// Firebase configuration
const firebaseConfig = {
  apiKey: 'AIzaSyDfttiQTc478T37h97t56Hj79o8f-qjyNA',
  authDomain: 'https://x-client-5bd1a-default-rtdb.firebaseio.com',
  projectId: 'x-client-5bd1a',
  storageBucket: 'x-client-5bd1a.appspot.com',
  messagingSenderId: '246395275175',
  appId: '1:246395275175:android:0a615e828852f4cd529882',
  measurementId: 'G-MZQPK0DW8R', // Optional
};

// Initialize Firebase
const firebaseApp = initializeApp(firebaseConfig);

const ChatScreen = ({currentUser = 'user1', otherUser = 'user4'}: Props) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [messageInput, setMessageInput] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const chatId1 = `${currentUser}/${otherUser}`;
    const chatId2 = `${otherUser}/${currentUser}`;

    const messagesRef1 = ref(getDatabase(firebaseApp), `messages/${chatId1}`);
    const messagesRef2 = ref(getDatabase(firebaseApp), `messages/${chatId2}`);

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
  }, [currentUser, otherUser]);

  const sendMessage = () => {
    if (messageInput.trim() !== '') {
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
    const isSentByCurrentUser = item.senderId === currentUser;
    const messageContainerStyle = isSentByCurrentUser
      ? styles.sentMessage
      : styles.receivedMessage;

    return (
      <View style={[styles.messageContainer, messageContainerStyle]}>
        <Text style={styles.messageText}>{item.text}</Text>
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
    <View style={styles.container}>
      <StatusBar
        backgroundColor={Colors.PrimaryWhite}
        barStyle={'dark-content'}
      />
      <FlatList
        data={messages.slice().reverse()}
        renderItem={renderMessage}
        keyExtractor={(_, index) => index.toString()}
        contentContainerStyle={styles.messageList}
        inverted
      />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Type your message"
          value={messageInput}
          onChangeText={text => setMessageInput(text)}
        />
        <TouchableOpacity onPress={sendMessage}>
          <EvilIcons name="sc-telegram" size={35} color={Colors.PrimaryBlack} />
        </TouchableOpacity>
      </KeyboardAvoidingView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.PrimaryWhite,
  },
  messageList: {
    paddingBottom: 10,
  },
  messageContainer: {
    borderRadius: 8,
    padding: 8,
    marginVertical: 4,
    maxWidth: '80%',
  },
  messageText: {
    color: Colors.PrimaryWhite,
  },
  sentMessage: {
    alignSelf: 'flex-end',
    backgroundColor: '#38A188',
  },
  receivedMessage: {
    alignSelf: 'flex-start',
    backgroundColor: '#001899',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.PrimaryWhite,
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderTopWidth: 1,
    borderTopColor: '#CCCCCC',
  },
  input: {
    flex: 1,
    height: 40,
    borderWidth: 1,
    borderColor: '#CCCCCC',
    borderRadius: 20,
    paddingHorizontal: 16,
    marginRight: 8,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.PrimaryWhite,
  },
});

export default ChatScreen;
