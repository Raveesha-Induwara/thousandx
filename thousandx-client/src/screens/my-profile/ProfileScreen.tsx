import {
  ActivityIndicator,
  BackHandler,
  Image,
  StatusBar,
  TouchableOpacity,
  View,
} from 'react-native';
import {Text} from '../../components/rneui';
import React, {useCallback, useState} from 'react';
import {useFocusEffect} from '@react-navigation/native';
import {Colors} from '../../utils/Colors';
import AntDesign from 'react-native-vector-icons/AntDesign';
import {ScrollView} from '../../components/rneui';
import {useTranslation} from 'react-i18next';
import {useNav} from '../../navigation/RootNavigation';
import {useConnection, useUser} from '@sezenta/react-native-connection';
import {t} from 'i18next';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useBottomTabBarHeight} from '@react-navigation/bottom-tabs';

// Define the props for profile navigation item
interface ProfileNavItemProps {
  icon: React.ReactNode;
  text: string;
  onPress: () => void;
}

// Define the props for logout button
interface LogoutButtonProps {
  onPress: () => void;
}

// Component for profile navigation item
const ProfileNavItem: React.FC<ProfileNavItemProps> = ({
  icon,
  text,
  onPress,
}) => (
  <TouchableOpacity
    className="flex-row items-center justify-between p-2 m-1 bg-primaryWhite-DEFAULT"
    onPress={onPress}>
    <View className="flex-row items-center">
      {icon}
      <Text className="ml-3 text-base text-primaryBlack-DEFAULT">{text}</Text>
    </View>
    <AntDesign name="right" size={20} color={Colors.PrimaryBlack} />
  </TouchableOpacity>
);

// Component for logout button
const LogoutButton: React.FC<LogoutButtonProps> = ({onPress}) => (
  <TouchableOpacity
    className="flex-row items-center p-2 m-1 bg-primaryWhite-DEFAULT"
    onPress={onPress}>
    <AntDesign name="logout" size={24} color={Colors.SecondaryRed} />
    <Text className="ml-3 text-base text-red-600">{t('Logout')}</Text>
  </TouchableOpacity>
);

// Profile component
const Profile = () => {
  const navigation = useNav();
  const {t} = useTranslation();
  const connection = useConnection();
  const user = useUser();
  const tabBarHeight = useBottomTabBarHeight();
  const [name, setName] = useState<string>();
  const [email, setEmail] = useState<string>();
  const [image, setImage] = useState<string>();
  const [isLoading, setIsLoading] = useState<boolean>(true);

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

  // clear app data and local storage
  const clearAppData = async function () {
    try {
      const keys = await AsyncStorage.getAllKeys();
      await AsyncStorage.multiRemove(keys);
      await AsyncStorage.clear();
    } catch (error) {
      console.error('Error clearing app data.');
    } finally {
      BackHandler.exitApp();
    }
  };

  // Render loading indicator if data is loading, otherwise render profile details
  if (isLoading) {
    return (
      <View className="justify-center flex-1 bg-white">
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
        <ScrollView
          className="bg-primaryWhite"
          showsVerticalScrollIndicator={false}>
          {/* <HeaderMyProfile /> */}
          <View className="flex-row items-center justify-center flex-initial pt-12 bg-secondaryBlue">
            <Text className="text-xl font-bold text-white ">
              {t('My Profile')}
            </Text>
          </View>

          <View className="flex-1 bg-secondaryBlue">
            <View className="items-center pt-5 mb-3">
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
              <Text className="mb-2 text-base font-semibold text-purple-300">
                {email}
              </Text>
            </View>
          </View>

          <ScrollView
            className="p-5 mb-5 bg-primaryWhite-DEFAULT"
            showsVerticalScrollIndicator={false}
            style={{marginBottom: tabBarHeight}}>
            <ProfileNavItem
              icon={
                <AntDesign name="user" size={20} color={Colors.PrimaryBlack} />
              }
              text={t('Edit Profile')}
              onPress={() => {
                navigation.navigate('EditProfileScreen');
              }}
            />
            <ProfileNavItem
              icon={
                <AntDesign
                  name="enviromento"
                  size={20}
                  color={Colors.PrimaryBlack}
                />
              }
              text={t('Manage Address')}
              onPress={() => {
                navigation.navigate('AddressManage');
              }}
            />
            <ProfileNavItem
              icon={
                <AntDesign name="earth" size={20} color={Colors.PrimaryBlack} />
              }
              text={t('Language')}
              onPress={() => {
                navigation.navigate('LanguageSelectionScreen');
              }}
            />
            <ProfileNavItem
              icon={
                <AntDesign
                  name="setting"
                  size={24}
                  color={Colors.PrimaryBlack}
                />
              }
              text={t('Settings')}
              onPress={() => {
                navigation.navigate('Setting');
              }}
            />
            <ProfileNavItem
              icon={
                <AntDesign
                  name="question"
                  size={26}
                  color={Colors.PrimaryBlack}
                />
              }
              text={t('Help & FAQ')}
              onPress={() => {
                navigation.navigate('FAQScreen');
              }}
            />
            <ProfileNavItem
              icon={
                <AntDesign
                  name="solution1"
                  size={24}
                  color={Colors.PrimaryBlack}
                />
              }
              text={t('Privacy and Policy')}
              onPress={() => {
                navigation.navigate('PrivacyPolicyScreen');
              }}
            />
            <ProfileNavItem
              icon={
                <AntDesign
                  name="infocirlceo"
                  size={24}
                  color={Colors.PrimaryBlack}
                />
              }
              text={t('Terms of use')}
              onPress={() => {
                navigation.navigate('TermOfUseScreen');
              }}
            />
            <LogoutButton onPress={clearAppData} />
          </ScrollView>
        </ScrollView>
      </>
    );
  }
};

export default Profile;
