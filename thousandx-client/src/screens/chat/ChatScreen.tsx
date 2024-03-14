// ChatScreen.js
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
} from 'react-native';
import {initializeApp} from 'firebase/app';
import {getDatabase, ref, onValue, push, off} from 'firebase/database';

interface Message {
  text: string;
  timestamp: number;
  sender: string;
}

// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: 'AIzaSyD0Hx2Jdq2rwJPNTmqj-peYA5eq1Vgoj14',
  authDomain: 'x-4742b.firebaseapp.com',
  projectId: 'x-4742b',
  storageBucket: 'x-4742b.appspot.com',
  messagingSenderId: '1011387127027',
  appId: '1:1011387127027:web:41d143dce32c1234e25386',
  measurementId: 'G-MZQPK0DW8R',
};

const firebaseApp = initializeApp(firebaseConfig);

const ChatScreen = () => {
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
        sender: 'user1', // Replace with actual user identification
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
        item.sender === 'user1' ? styles.sentMessage : styles.receivedMessage,
      ]}>
      <Text style={styles.messageText}>{item.text}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={messages}
        renderItem={renderMessage}
        keyExtractor={item => item.timestamp.toString()}
        contentContainerStyle={styles.messagesContainer}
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
        <TouchableOpacity style={styles.sendButton} onPress={sendMessage}>
          <Text style={styles.sendButtonText}>Send</Text>
        </TouchableOpacity>
      </KeyboardAvoidingView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
    paddingBottom: 80,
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
    backgroundColor: '#521423',
  },
  receivedMessage: {
    alignSelf: 'flex-start',
    backgroundColor: '#521423',
  },
  messageText: {
    color: '#FFFFFF',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderTopWidth: 1,
    borderColor: '#CCCCCC',
    padding: 8,
  },
  input: {
    flex: 1,
    height: 40,
    borderWidth: 1,
    borderRadius: 4,
    marginRight: 8,
    paddingHorizontal: 8,
  },
  sendButton: {
    backgroundColor: '#007BFF',
    borderRadius: 4,
    paddingVertical: 8,
    paddingHorizontal: 16,
  },
  sendButtonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
});

export default ChatScreen;
