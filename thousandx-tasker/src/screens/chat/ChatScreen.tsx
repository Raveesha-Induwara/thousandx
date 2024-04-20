import React, {useState, useEffect} from 'react';
import {View, StatusBar, ActivityIndicator, Alert} from 'react-native';
import {GiftedChat, IMessage} from 'react-native-gifted-chat';
import {initializeApp} from 'firebase/app';
import {getDatabase, ref, onValue, push, off, get} from 'firebase/database';
import {useTranslation} from 'react-i18next';
import {Screen} from '../../navigation/RootNavigation';
import {useUser} from '@sezenta/react-native-connection';
import {Colors} from '../../utils/Colors';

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
  const {t} = useTranslation();
  const [messages, setMessages] = useState<IMessage[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const chatId1 = `${currentUser.phone}/${otherUser}`;
    const chatId2 = `${otherUser}/${currentUser.phone}`;

    const messagesRef1 = ref(getDatabase(firebaseApp), `messages/${chatId1}`);
    const messagesRef2 = ref(getDatabase(firebaseApp), `messages/${chatId2}`);

    const onMessage = (snapshot: any) => {
      if (snapshot.val()) {
        const messageArray: IMessage[] = Object.values(snapshot.val()).map(
          (message: any) => ({
            _id: message.timestamp,
            text: message.text,
            createdAt: new Date(message.timestamp),
            user: {
              _id: message.senderId,
            },
          }),
        );
        setMessages(messageArray.reverse()); // Reverse the order of messages array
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
  const onSend = (newMessages: IMessage[] = []) => {
    const newMessage = newMessages[0];
    const messageToSend = {
      text: newMessage.text,
      timestamp: newMessage.createdAt.getTime(),
      senderId: currentUser.phone,
      receiverId: otherUser,
    };

    const chatId1 = `${currentUser.phone}/${otherUser}`;
    const chatId2 = `${otherUser}/${currentUser.phone}`;

    const chatRef1 = ref(getDatabase(firebaseApp), `messages/${chatId1}`);
    const chatRef2 = ref(getDatabase(firebaseApp), `messages/${chatId2}`);

    get(chatRef1)
      .then(snapshot1 => {
        if (snapshot1.exists()) {
          push(chatRef1, messageToSend)
            .then(() => console.log('Message sent successfully'))
            .catch(error => {
              console.error('Error sending message:', error);
              // Display error message if message fails to send
              Alert.alert('Error', 'Failed to send message', [{text: 'OK'}]);
            });
        } else {
          get(chatRef2)
            .then(snapshot2 => {
              if (snapshot2.exists()) {
                push(chatRef2, messageToSend)
                  .then(() => console.log('Message sent successfully'))
                  .catch(error => {
                    console.error('Error sending message:', error);
                    // Display error message if message fails to send
                    Alert.alert('Error', 'Failed to send message', [
                      {text: 'OK'},
                    ]);
                  });
              } else {
                // Create a new chat node and push the message
                push(chatRef1, messageToSend)
                  .then(() => console.log('Message sent successfully'))
                  .catch(error => {
                    console.error('Error sending message:', error);
                    // Display error message if message fails to send
                    Alert.alert('Error', 'Failed to send message', [
                      {text: 'OK'},
                    ]);
                  });
              }
            })
            .catch(error =>
              console.error('Error checking receiver chat:', error),
            );
        }
      })
      .catch(error => console.error('Error checking sender chat:', error));
  };

  if (loading) {
    return (
      <View className="flex-1 justify-center bg-primaryWhite items-center">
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
      <GiftedChat
        messages={messages}
        onSend={onSend}
        user={{
          _id: currentUser.phone,
        }}
        placeholder={t('Type your message')}
        alwaysShowSend={true} // Set alwaysShowSend prop to true
        isTyping={true} // Enable the is typing indicator
      />
    </View>
  );
};
