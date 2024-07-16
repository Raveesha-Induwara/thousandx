import React, {useState, useEffect, useLayoutEffect} from 'react';
import {
  View,
  StatusBar,
  ActivityIndicator,
  Alert,
  TouchableOpacity,
  Text,
  Image,
  Pressable,
  Dimensions,
  Linking,
} from 'react-native';
import {GiftedChat, IMessage, Actions, Bubble} from 'react-native-gifted-chat';
import {initializeApp} from 'firebase/app';
import {getDatabase, ref, onValue, push, off, get} from 'firebase/database';
import {
  getStorage,
  ref as storageRef,
  uploadBytes,
  getDownloadURL,
} from 'firebase/storage';
import {useTranslation} from 'react-i18next';
import {launchImageLibrary, launchCamera} from 'react-native-image-picker';
import {Screen} from '../../navigation/RootNavigation';
import {useUser} from '@sezenta/react-native-connection';
import {Colors} from '../../utils/Colors';
import firebaseConfig from './firebaseConfig';
import Icon from 'react-native-vector-icons/AntDesign';
import {useNavigation} from '@react-navigation/native';
import FontAwesome from 'react-native-vector-icons/FontAwesome6';

// Get screen dimension
const screenWidth = Dimensions.get('window').width;

// RPH and RPW are functions to set responsive width and height
const RPW = (percentage: number) => {
  return (percentage / 100) * screenWidth;
};

// Initialize Firebase
const firebaseApp = initializeApp(firebaseConfig);
const storage = getStorage(firebaseApp);

export const ChatScreen: Screen<'ChatScreen'> = ({route}) => {
  const otherUser = route.params.phone;
  const currentUser = useUser();
  const {t} = useTranslation();
  const [messages, setMessages] = useState<IMessage[]>([]);
  const [loading, setLoading] = useState(true);
  const {name, imageUrl} = route.params;
  const navigation = useNavigation();

  useLayoutEffect(() => {
    navigation.setOptions({
      title: name, // Set the title of the screen to the name of the chat partner
      // eslint-disable-next-line react/no-unstable-nested-components
      headerTitle: () => (
        //containing profile image and name
        <View
          className="flex-1 flex-row items-center justify-around"
          style={{marginRight: RPW(25)}}>
          <Image
            source={
              imageUrl == 'undefined' || imageUrl == null || imageUrl == ''
                ? require('../../assets/app-images/emptyProfile.jpg')
                : {uri: imageUrl}
            }
            className="rounded-full w-12 h-12"
          />
          {/* Name */}
          <View className="ml-3">
            <Text className="font-medium text-base text-secondaryBlack">
              {name.length > 20 ? `${name.substring(0, 20)}...` : name}
            </Text>
          </View>
          {/* Call Icon */}
          <Pressable
            className="ml-10"
            onPress={() => {
              // Navigate to the phone call app with the phone number
              let phone = String(route.params.phone);
              let formattedPhoneNumber = `tel:${phone}`;
              Linking.openURL(formattedPhoneNumber);
            }}>
            <FontAwesome name="phone" color={Colors.SecondaryBlue} size={20} />
          </Pressable>
        </View>
      ),
    });
  }, [navigation, name, imageUrl, route.params.phone]);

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
            image: message.imageUrl || null,
          }),
        );
        setMessages(messageArray.reverse());
      }
      setLoading(false);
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
      text: newMessage.text || '',
      timestamp:
        newMessage.createdAt instanceof Date
          ? newMessage.createdAt.getTime()
          : newMessage.createdAt,
      senderId: currentUser.phone,
      receiverId: otherUser,
      imageUrl: newMessage.image || '',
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
                    Alert.alert(t('Error'), t('Failed to send message'), [
                      {text: 'OK'},
                    ]);
                  });
              } else {
                push(chatRef1, messageToSend)
                  .then(() => console.log('Message sent successfully'))
                  .catch(error => {
                    console.error('Error sending message:', error);
                    Alert.alert(t('Error'), t('Failed to send message'), [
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

  const handleImageUpload = async (uri: string) => {
    if (!uri) {
      Alert.alert('Error', 'Invalid image URI', [{text: 'OK'}]);
      return;
    }

    const fileName = uri.substring(uri.lastIndexOf('/') + 1);
    const storageReference = storageRef(storage, `images/${fileName}`);

    try {
      const response = await fetch(uri);
      const blob = await response.blob();

      const snapshot = await uploadBytes(storageReference, blob);
      const downloadURL = await getDownloadURL(snapshot.ref);

      onSend([
        {
          _id: new Date().getTime(),
          text: '',
          createdAt: new Date(),
          user: {
            _id: currentUser.phone,
          },
          image: downloadURL,
        },
      ]);
    } catch (error) {
      console.error('Error uploading image:', error);
      Alert.alert('Error', 'Failed to upload image', [{text: 'OK'}]);
    }
  };

  const pickImage = async () => {
    console.log('Opening gallery...');
    launchImageLibrary({mediaType: 'mixed', quality: 0.7}, response => {
      console.log('Gallery response:', response);
      if (
        response.didCancel ||
        !response.assets ||
        response.assets.length === 0
      ) {
        console.log('No image selected or cancelled');
        Alert.alert('Error', 'No image selected', [{text: 'OK'}]);
        return;
      }
      if (response.assets[0].uri) {
        console.log('Selected image URI:', response.assets[0].uri);
        handleImageUpload(response.assets[0].uri);
      } else {
        console.log('Invalid image URI');
        Alert.alert('Error', 'Invalid image URI', [{text: 'OK'}]);
      }
    });
  };

  // *lunch camera should be applied as selection not yet added
  const takePhoto = async () => {
    console.log('Opening camera...');
    launchCamera({mediaType: 'photo', quality: 0.7}, response => {
      console.log('Camera response:', response);
      if (
        response.didCancel ||
        !response.assets ||
        response.assets.length === 0
      ) {
        console.log('No photo taken or cancelled');
        Alert.alert('Error', 'No photo taken', [{text: 'OK'}]);
        return;
      }
      if (response.assets[0].uri) {
        console.log('Taken photo URI:', response.assets[0].uri);
        handleImageUpload(response.assets[0].uri);
      } else {
        console.log('Invalid photo URI');
        Alert.alert('Error', 'Invalid photo URI', [{text: 'OK'}]);
      }
    });
  };

  const renderActions = (props: any) => (
    <Actions
      {...props}
      options={{
        'Choose From Library': () => pickImage(),
        'Take Photo': () => takePhoto(),
      }}
      // eslint-disable-next-line react/no-unstable-nested-components
      icon={() => (
        <TouchableOpacity onPress={() => pickImage()}>
          <Icon name="camera" size={28} color={Colors.PrimaryBlack} />
        </TouchableOpacity>
      )}
    />
  );
  // ! Their was left margin come by default to remove it added this bubble property and change left margin
  const renderBubble = (props: any) => {
    return (
      <Bubble
        {...props}
        wrapperStyle={{
          left: {
            marginLeft: -35, // * Adjust this value to increase space from the left margin
          },
          right: {
            marginRight: 0, // * Adjust this value if you need to change the right margin as well
          },
        }}
      />
    );
  };

  if (loading) {
    return (
      <View className="items-center justify-center flex-1 bg-white">
        <ActivityIndicator size="large" color={Colors.PrimaryBlue} />
        <Text className="mt-2 text-primaryBlue">{t('Loading...')}</Text>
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
        alwaysShowSend={true}
        isTyping={true}
        renderActions={renderActions}
        renderBubble={renderBubble} // * left margin removed
        scrollToBottom={true}
      />
    </View>
  );
};
