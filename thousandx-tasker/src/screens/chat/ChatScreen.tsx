import React, {useState, useEffect} from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  StatusBar,
  ActivityIndicator,
} from 'react-native';
import {Text} from '../../components/rneui';
import {initializeApp} from 'firebase/app';
import {getDatabase, ref, onValue, push, off, get} from 'firebase/database';
import EvilIcons from 'react-native-vector-icons/EvilIcons';
import {Colors} from '../../utils/Colors';
import {useTranslation} from 'react-i18next';
import {Screen} from '../../navigation/RootNavigation';
import {useUser} from '@sezenta/react-native-connection';

interface Message {
  text: string;
  timestamp: number;
  senderId: string; // Unique identifier for the sender
  receiverId: string; // Unique identifier for the receiver
}

// Firebase configuration
const firebaseConfig = {
  apiKey: 'AIzaSyDfttiQTc478T37h97t56Hj79o8f-qjyNA',
  authDomain: 'https://x-client-5bd1a-default-rtdb.firebaseio.com',
  projectId: 'x-client-5bd1a',
  storageBucket: 'x-client-5bd1a.appspot.com',
  messagingSenderId: '246395275175',
  appId: '1:246395275175:android:7479bf2627a8fb87529882',
  measurementId: 'G-MZQPK0DW8R', // Optional
};

// Initialize Firebase
const firebaseApp = initializeApp(firebaseConfig);

export const ChatScreen: Screen<'ChatScreen'> = ({route}) => {
  const otherUser = route.params.phone;
  const currentUser = useUser();
  //console.log(otherUser, 'AND', currentUser.phone);
  const [messages, setMessages] = useState<Message[]>([]);
  const [messageInput, setMessageInput] = useState('');
  const [loading, setLoading] = useState(true);
  const {t} = useTranslation();

  useEffect(() => {
    const chatId1 = `${currentUser.phone}/${otherUser}`;
    const chatId2 = `${otherUser}/${currentUser.phone}`;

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
  }, [currentUser.phone, otherUser]);

  const sendMessage = () => {
    if (messageInput.trim() !== '') {
      const newMessage: Message = {
        text: messageInput,
        timestamp: new Date().getTime(),
        senderId: currentUser.phone,
        receiverId: otherUser,
      };

      const receiverChatRef = ref(
        getDatabase(firebaseApp),
        `messages/${otherUser}/${currentUser.phone}`,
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
              `messages/${currentUser.phone}/${otherUser}`,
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
    const isSentByCurrentUser = item.senderId === currentUser.phone;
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
      <View className="flex-1 justify-center items-center bg-primaryWhite">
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
        data={messages.slice().reverse()} //Latest send messages display in the bottom of the screen
        renderItem={renderMessage}
        keyExtractor={(_, index) => index.toString()}
        inverted //Message block render from bottom to top
      />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-row items-center bg-primaryWhite py-2 px-4 border-t-2 border-t-gray-300">
        {/*Message text input field */}
        <TextInput
          className="flex-1 h-10 rounded-3xl px-3 border-2 mr-2 border-gray-300"
          placeholder={t('Type your message')}
          value={messageInput}
          onChangeText={text => setMessageInput(text)}
        />
        {/*Message send icon */}
        <TouchableOpacity onPress={sendMessage}>
          <EvilIcons name="sc-telegram" size={35} color={Colors.PrimaryBlack} />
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
});
