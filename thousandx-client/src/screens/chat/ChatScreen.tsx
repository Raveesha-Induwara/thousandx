import React, {useState, useEffect} from 'react';
import {View, StatusBar, ActivityIndicator, Alert} from 'react-native';
import {GiftedChat, IMessage} from 'react-native-gifted-chat';
import {initializeApp} from 'firebase/app';
import {getDatabase, ref, onValue, push, off, get} from 'firebase/database';
import {useTranslation} from 'react-i18next';
import {Screen} from '../../navigation/RootNavigation';
import {useUser} from '@sezenta/react-native-connection';
import {Colors} from '../../utils/Colors';
import firebaseConfig from './firebaseConfig';

// Initialize Firebase
const firebaseApp = initializeApp(firebaseConfig);

export const ChatScreen: Screen<'ChatScreen'> = ({route}) => {
  const otherUser = route.params.phone;
  const currentUser = useUser();
  const {t} = useTranslation();
  const [messages, setMessages] = useState<IMessage[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Define chat IDs for both users
    const chatId1 = `${currentUser.phone}/${otherUser}`;
    const chatId2 = `${otherUser}/${currentUser.phone}`;
    // Reference to messages for both chat IDs
    const messagesRef1 = ref(getDatabase(firebaseApp), `messages/${chatId1}`);
    const messagesRef2 = ref(getDatabase(firebaseApp), `messages/${chatId2}`);
    // Callback function to handle new messages
    const onMessage = (snapshot: any) => {
      if (snapshot.val()) {
        // Convert Firebase snapshot to an array of messages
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
    // Set up listeners to track changes in both chat threads
    onValue(messagesRef1, onMessage);
    onValue(messagesRef2, onMessage);

    return () => {
      off(messagesRef1, 'value');
      off(messagesRef2, 'value');
    };
  }, [currentUser.phone, otherUser]);
  // Function to send a new message
  const onSend = (newMessages: IMessage[] = []) => {
    const newMessage = newMessages[0];
    const messageToSend = {
      text: newMessage.text,
      timestamp:
        newMessage.createdAt instanceof Date
          ? newMessage.createdAt.getTime()
          : newMessage.createdAt,
      senderId: currentUser.phone,
      receiverId: otherUser,
    };

    const chatId1 = `${currentUser.phone}/${otherUser}`;
    const chatId2 = `${otherUser}/${currentUser.phone}`;

    const chatRef1 = ref(getDatabase(firebaseApp), `messages/${chatId1}`);
    const chatRef2 = ref(getDatabase(firebaseApp), `messages/${chatId2}`);
    // Check if chat exists for the sender
    get(chatRef1)
      .then(snapshot1 => {
        if (snapshot1.exists()) {
          // Chat exists, push message to the existing chat
          push(chatRef1, messageToSend)
            .then(() => console.log('Message sent successfully'))
            .catch(error => {
              console.error('Error sending message:', error);
              // Display error message if message fails to send
              Alert.alert('Error', 'Failed to send message', [{text: 'OK'}]);
            });
        } else {
          // Check if chat exists for the receiver
          get(chatRef2)
            .then(snapshot2 => {
              if (snapshot2.exists()) {
                // Chat exists, push message to the existing chat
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
