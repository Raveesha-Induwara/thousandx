import {
  ActivityIndicator,
  Image,
  StatusBar,
  TouchableOpacity,
  View,
} from 'react-native';
import {Text} from '../../components/rneui';
import React, {useCallback, useState} from 'react';
import {
  NavigationProp,
  useFocusEffect,
  useNavigation,
} from '@react-navigation/native';
import {Colors} from '../../utils/Colors';
import AntDesign from 'react-native-vector-icons/AntDesign';
import {ScrollView} from '../../components/rneui';
import {useTranslation} from 'react-i18next';
//import AsyncStorage from '@react-native-async-storage/async-storage';
import {RootStackParamList} from '../../navigation/RootNavigation';
import {useConnection, useUser} from '@sezenta/react-native-connection';

const Profile = () => {
  StatusBar.setBackgroundColor(Colors.PrimaryBlue);
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();
  const {t} = useTranslation();
  const connection = useConnection();
  const user = useUser();
  const [name, setName] = useState<string>();
  const [email, setEmail] = useState<string>();
  const [image, setImage] = useState<string>();
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // State to store selected image
  //const [selectedImage, setSelectedImage] = useState<null | string>(null);

  // const loadSelectedImage = async () => {
  //   try {
  //     const storedImage = await AsyncStorage.getItem('selectedImage');
  //     if (storedImage) {
  //       setSelectedImage(storedImage);
  //     }
  //   } catch (error) {
  //     console.error('Error loading selected image:', error);
  //   }
  // };
  // Use useFocusEffect to run the effect when the screen comes into focus
  // useFocusEffect(
  //   React.useCallback(() => {
  //     loadSelectedImage();
  //   }, []),
  // );

  // Get user name and email
  const fetchDataFromDB = useCallback(() => {
    try {
      const res = connection.get(`client/${user._id}`);
      res.then(response => {
        const userName = response.data.firstName + ' ' + response.data.lastName;
        setImage(response.data.profilePic);
        setIsLoading(false);
        if (response.data.firstName === undefined) {
          setName('User Name');
          setEmail('Email');
        } else {
          setName(userName);
          setEmail(response.data.email);
        }
      });
    } catch (e) {
      console.log('Error ', e);
    }
  }, [connection, user._id]);

  // Fetch data
  useFocusEffect(
    useCallback(() => {
      fetchDataFromDB();
    }, [fetchDataFromDB]),
  );

  if (isLoading) {
    return (
      <View className="flex-1 justify-center">
        <ActivityIndicator size={'large'} color={Colors.PrimaryBlack} />
      </View>
    );
  } else {
    return (
      <>
        <StatusBar
          barStyle={'dark-content'}
          backgroundColor={Colors.SecondaryBlue}
        />
        <ScrollView className="bg-primaryWhite">
          {/* <HeaderMyProfile /> */}
          <View className="bg-secondaryBlue flex-row pt-12 flex-initial items-center justify-center">
            <Text className=" text-xl font-bold text-white  ">
              {t('My Profile')}
            </Text>
          </View>

          <View className="flex-1 bg-secondaryBlue">
            <View className="items-center mb-3 pt-5">
              {image !== undefined ? (
                <Image
                  source={{uri: image}}
                  className="w-32 h-32 rounded-full"
                />
              ) : (
                //add a default image for the start
                <Image
                  source={require('../../assets/app-images/emptyProfile.jpg')}
                  className="w-32 h-32 rounded-full"
                />
              )}
            </View>

            <View className="items-center">
              {/* Name */}
              <Text className="text-base font-semibold text-white">{name}</Text>

              {/* Email */}
              <Text className="text-base font-semibold mb-2 text-purple-300">
                {email}
              </Text>
            </View>
          </View>

          <View className=" flex-1 bg-white">
            {/*Add the tab of edit profile screen*/}
            <TouchableOpacity
              className="flex-row items-center justify-between bg-white p-2.5 rounded-2xl mx-2 mt-4 border-neutral-600"
              onPress={() => {
                // Navigating to EditProfileScreen
                navigation.navigate('EditProfileScreen');
              }}>
              <View className="w-9 items-center">
                <AntDesign name="user" size={20} color={Colors.PrimaryBlack} />
              </View>
              <View className="flex-1 justify-center ">
                <Text className="font-normal text-black text-lg">
                  {t('Edit Profile')}
                </Text>
              </View>
              <View className="w-9 items-center">
                <AntDesign name="right" size={20} color={Colors.PrimaryBlack} />
              </View>
            </TouchableOpacity>
            {/*Add the tab of manage screen*/}
            <TouchableOpacity
              className="flex-row items-center justify-between bg-white p-2.5 rounded-2xl mx-2 mt-2 border-neutral-600"
              onPress={() => {
                // Navigating to manage address screen
                //add the screen name
                navigation.navigate('AddressManage');
              }}>
              <View className="w-9 items-center">
                <AntDesign
                  name="enviromento"
                  size={20}
                  color={Colors.PrimaryBlack}
                />
              </View>
              <View className="flex-1 justify-center ">
                <Text className="font-normal text-black text-lg">
                  {t('Manage Address')}
                </Text>
              </View>
              <View className="w-9 items-center">
                <AntDesign name="right" size={20} color={Colors.PrimaryBlack} />
              </View>
            </TouchableOpacity>
            {/*Add the tab of Language screen*/}
            <TouchableOpacity
              className="flex-row items-center justify-between bg-white p-2.5 rounded-2xl mx-2 mt-2 border-neutral-600"
              onPress={() => {
                // Navigating to Language screen
                //add the screen name
                navigation.navigate('LanguageSelectionScreen');
              }}>
              <View className="w-9 items-center">
                <AntDesign name="earth" size={20} color={Colors.PrimaryBlack} />
              </View>
              <View className="flex-1 justify-center ">
                <Text className="font-normal text-black text-lg">
                  {t('Language')}
                </Text>
              </View>
              <View className="w-9 items-center">
                <AntDesign name="right" size={20} color={Colors.PrimaryBlack} />
              </View>
            </TouchableOpacity>
            {/*Add the tab of Settings screen*/}
            <TouchableOpacity
              className="flex-row items-center justify-between bg-white p-2.5 rounded-2xl mx-2 mt-2 border-neutral-600"
              onPress={() => {
                // Navigating to Settings screen
                //add the screen name
                navigation.navigate('LanguageSelectionScreen');
              }}>
              <View className="w-9 items-center">
                <AntDesign
                  name="setting"
                  size={24}
                  color={Colors.PrimaryBlack}
                />
              </View>
              <View className="flex-1 justify-center ">
                <Text className="font-normal text-black text-lg">
                  {t('Settings')}
                </Text>
              </View>
              <View className="w-9 items-center">
                <AntDesign name="right" size={20} color={Colors.PrimaryBlack} />
              </View>
            </TouchableOpacity>
            {/*Add the tab of Help & FAQ screen*/}
            <TouchableOpacity
              className="flex-row items-center justify-between bg-white p-2.5 rounded-2xl mx-2 mt-2 border-neutral-600"
              onPress={() => {
                // Navigating to Help & FAQ screen
                //add the screen name
                navigation.navigate('LanguageSelectionScreen');
              }}>
              <View className="w-9 items-center">
                <AntDesign
                  name="question"
                  size={26}
                  color={Colors.PrimaryBlack}
                />
              </View>
              <View className="flex-1 justify-center ">
                <Text className="font-normal text-black text-lg">
                  {t('Help & FAQ')}
                </Text>
              </View>
              <View className="w-9 items-center">
                <AntDesign name="right" size={20} color={Colors.PrimaryBlack} />
              </View>
            </TouchableOpacity>
            {/*Add the tab of  Privacy and Policy screen*/}
            <TouchableOpacity
              className="flex-row items-center justify-between bg-white p-2.5 rounded-2xl mx-2 mt-2 border-neutral-600"
              onPress={() => {
                // Navigating to  Privacy and Policy screen
                //add the screen name
                navigation.navigate('LanguageSelectionScreen');
              }}>
              <View className="w-9 items-center">
                <AntDesign
                  name="solution1"
                  size={24}
                  color={Colors.PrimaryBlack}
                />
              </View>
              <View className="flex-1 justify-center ">
                <Text className="font-normal text-black text-lg">
                  {t('Privacy and Policy')}
                </Text>
              </View>
              <View className="w-9 items-center">
                <AntDesign name="right" size={20} color={Colors.PrimaryBlack} />
              </View>
            </TouchableOpacity>
            {/*Add the tab of  Privacy and Policy screen*/}
            <TouchableOpacity
              className="flex-row items-center justify-between bg-white p-2.5 rounded-2xl mx-2 mt-2 border-neutral-600"
              onPress={() => {
                // Navigating to  Privacy and Policy screen
                //add the screen name
                navigation.navigate('LanguageSelectionScreen');
              }}>
              <View className="w-9 items-center">
                <AntDesign
                  name="infocirlceo"
                  size={24}
                  color={Colors.PrimaryBlack}
                />
              </View>
              <View className="flex-1 justify-center ">
                <Text className="font-normal text-black text-lg">
                  {t('Terms of use')}
                </Text>
              </View>
              <View className="w-9 items-center">
                <AntDesign name="right" size={20} color={Colors.PrimaryBlack} />
              </View>
            </TouchableOpacity>
            {/* Logout button with icon */}
            <TouchableOpacity
              className="flex-row items-center bg-white p-2.5 rounded-xl mx-3 mt-2 mb-56"
              onPress={() => {
                // Handle logout
                navigation.navigate('Welcome');
              }}>
              <View className="w-7 items-center">
                <AntDesign
                  name="logout"
                  size={24}
                  color={Colors.SecondaryRed}
                />
              </View>
              <View className="flex-1 justify-center ml-2.5 ">
                <Text className="font-normal text-red-500 text-lg">
                  {t('Logout')}
                </Text>
              </View>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </>
    );
  }
};

export default Profile;
