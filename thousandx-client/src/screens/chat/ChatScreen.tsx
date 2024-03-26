// ChatScreen.js
import React, {useState, useEffect} from 'react';
import {Screen, useNav} from '../../navigation/RootNavigation';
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
} from 'react-native';
import {initializeApp} from 'firebase/app';
import {getDatabase, ref, onValue, push, off} from 'firebase/database';
import EvilIcons from 'react-native-vector-icons/EvilIcons';
import {Colors} from '../../utils/Colors';

interface Message {
  text: string;
  timestamp: number;
  sender: string;
}

// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: 'AIzaSyD0Hx2Jdq2rwJPNTmqj-peYA5eq1Vgoj14',
  authDomain: 'x-79e48.firebaseapp.com',
  projectId: 'x-79e48',
  storageBucket: 'https://x-79e48-default-rtdb.firebaseio.com/',
  messagingSenderId: '1011387127027',
  appId: '1:1018711180026:android:5cf1fa11cdb18746b5bf43',
  measurementId: 'G-MZQPK0DW8R',
};

const firebaseApp = initializeApp(firebaseConfig);

const ChatScreen: Screen<'ChatScreen'> = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [messageInput, setMessageInput] = useState('');

  useEffect(() => {
    const messagesRef = ref(getDatabase(firebaseApp), 'messages');
    onValue(messagesRef, snapshot => {
      if (snapshot.val()) {
        const messageArray: Message[] = Object.values(snapshot.val());
        setMessages(messageArray);
      }
    });

    return () => {
      off(messagesRef, 'value');
    };
  }, []);

  const sendMessage = () => {
    if (messageInput.trim() !== '') {
      const newMessage: Message = {
        text: messageInput,
        timestamp: new Date().getTime(),
        sender: 'user2', // Replace with actual user identification
      };

      const messagesRef = ref(getDatabase(firebaseApp), 'messages');
      push(messagesRef, newMessage);
      setMessageInput('');
    }
  };

  const renderMessage = ({item}: {item: Message}) => (
    <View
      style={[
        styles.messageContainer,
        item.sender === 'user2' ? styles.sentMessage : styles.receivedMessage,
      ]}>
      <Text style={styles.messageText}>{item.text}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar
        backgroundColor={Colors.PrimaryWhite}
        barStyle={'dark-content'}
      />
      <FlatList
        data={messages.slice().reverse()}
        renderItem={renderMessage}
        keyExtractor={item => item.timestamp.toString()}
        contentContainerStyle={styles.messagesContainer}
        inverted={true}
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
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
    paddingBottom: 78,
    paddingTop: 30,
  },

  messagesContainer: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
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
  messageText: {
    color: '#FFFFFF',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between', // Adjusted for better spacing
    borderTopWidth: 1,
    borderColor: '#CCCCCC',
    padding: 8,
    backgroundColor: '#FFFFFF', // Background color for the input container
    elevation: 5, // Add elevation for a subtle shadow effect (Android only)
    marginBottom: 0,
  },
  input: {
    flex: 1,
    height: 40,
    borderWidth: 1,
    borderRadius: 20, // Increase the border radius for a more rounded appearance
    paddingHorizontal: 16, // Increased horizontal padding for better readability
    backgroundColor: '#F3F3F3', // Background color for the text input
  },
  sendButton: {
    backgroundColor: '#007BFF',
    borderRadius: 20, // Increase the border radius for consistency
    paddingVertical: 10, // Adjusted padding for better appearance
    paddingHorizontal: 16,
  },
  sendButtonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
});

export default ChatScreen;
