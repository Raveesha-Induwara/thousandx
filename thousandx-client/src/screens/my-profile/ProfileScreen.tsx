import {ActivityIndicator, Image, TouchableOpacity, View} from 'react-native';
import {Text} from '../../components/rneui';
import React, {useCallback, useEffect, useState} from 'react';
import {useFocusEffect} from '@react-navigation/native';
import {Colors} from '../../utils/Colors';
import AntDesign from 'react-native-vector-icons/AntDesign';
import {ScrollView} from '../../components/rneui';
import {useTranslation} from 'react-i18next';
import {useNav} from '../../navigation/RootNavigation';
import {useConnection, useUser} from '@sezenta/react-native-connection';
import {t} from 'i18next';
import {useBottomTabBarHeight} from '@react-navigation/bottom-tabs';
import messaging from '@react-native-firebase/messaging';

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
  const [image, setImage] = useState<any>();
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // Get user name and email
  const fetchDataFromDB = useCallback(() => {
    try {
      if (user) {
        const res = connection.get(`client/${user._id}`);
        res.then(response => {
          const userName =
            response.data.firstName + ' ' + response.data.lastName;
          setImage(response.data.profilePic);
          if (response.data.firstName === undefined) {
            setName('User Name');
            setEmail('Email');
          } else {
            setName(userName);
            setEmail(response.data.email);
          }
        });
      }
    } catch (e) {
      console.log('Error ', e);
    } finally {
      setIsLoading(false);
    }
  }, [connection, user]);

  // Fetch data
  useFocusEffect(
    useCallback(() => {
      fetchDataFromDB();
    }, [fetchDataFromDB]),
  );

  // //Requests the user's permission to receive notifications
  // async function requestUserPermission(): Promise<void> {
  //   console.log('Token1');
  //   const authStatus = await messaging().requestPermission();
  //   const enabled =
  //     authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
  //     authStatus === messaging.AuthorizationStatus.PROVISIONAL;

  //   if (enabled) {
  //     console.log('Authorization status:', authStatus);
  //   }
  // }

  // //Retrieves the FCM token for the device
  // const getToken = async () => {
  //   console.log('Token2');
  //   const token = await messaging().getToken();
  //   console.log('Token', token);
  //   console.log('User ID', user._id);
  //   const res2 = await connection.post('notification/fcm-token/', JSON.stringify({userID: user._id, fcmToken: token}));
  //   console.log("fcm token data", res2.data)
  // };

  // useEffect(() => {
  //   requestUserPermission();
  //   getToken();
  // }, [user]);

  // Logout Function
  const clearAppData = async function () {
    try {
      navigation.navigate('OnBoarding');
      connection.logout();
    } catch (error) {
      console.error('Error clearing app data.');
    }
  };

  // Render loading indicator if data is loading, otherwise render profile details
  if (isLoading) {
    return (
      <View className="items-center justify-center flex-1 bg-white">
        <ActivityIndicator size="large" color={Colors.PrimaryBlue} />
        <Text className="mt-2 text-primaryBlue">Loading...</Text>
      </View>
    );
  } else {
    return (
      <>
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
