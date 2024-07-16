import {
  View,
  Dimensions,
  Pressable,
  ScrollView,
  StatusBar,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import React, {useCallback, useState} from 'react';
import {Text, Image} from '../../components/rneui';
import {SafeAreaView} from 'react-native-safe-area-context';
import {useTranslation} from 'react-i18next';
import Icon from 'react-native-vector-icons/FontAwesome6';
import AntDesign from 'react-native-vector-icons/AntDesign';
import {Colors} from '../../utils/Colors';
import {useNav} from '../../navigation/RootNavigation';
import {useConnection, useUser} from '@sezenta/react-native-connection';
import {useMasterData} from '../../common/MasterData';
import {useFocusEffect} from '@react-navigation/native';

// Get screen dimension
const screenWidth = Dimensions.get('window').width;

// RPH is a function to set responsive width
const RPW = (percentage: number) => {
  return (percentage / 100) * screenWidth;
};

//Screen<'Profile'>
export const ProfileScreen = () => {
  const user = useUser();
  const navigation = useNav(); // Navigation in stance
  const {t} = useTranslation(); // Translation function
  const connection = useConnection();
  const {getMasterDataValue} = useMasterData();
  const [isLoading, setIsLoading] = useState<boolean>(true); // Loading state for initial data fetch
  const [avgRate, setAvgRate] = useState<number>();
  const [details, setDetails] = useState({
    firstName: '',
    lastName: '',
    homeTown: '',
    email: '',
    profilePic: '', //set image to the database saved s3 image url
  });
  const [serviceDetails, setServiceDetails] = useState({
    serviceType: '',
    serviceCategory: '',
    subServiceCategory: '',
  });

  // Get average rating value
  const getAvgRate = useCallback(async () => {
    try {
      if (user) {
        const res = connection.get(`reviews/average_rate/${user._id}`);
        res.then(response => {
          setAvgRate(response.data);
        });
      }
    } catch (e) {
      console.log(e);
    }
  }, [connection, user]);

  // Get personal details and service details from db if available
  const fetchDataFromDB = useCallback(() => {
    try {
      if (user) {
        const personalDetails = connection.get(
          `tasker/personal_details/${user._id}`,
        );
        const service_details = connection.get(
          `tasker/service_details/${user._id}`,
        );
        personalDetails.then(response => {
          setDetails(response.data);
        });
        service_details.then(response => {
          setServiceDetails(response.data);
        });
        setIsLoading(false);
      }
    } catch (e) {
      console.log(e);
    }
  }, [connection, user]);

  //  //Requests the user's permission to receive notifications
  //  async function requestUserPermission(): Promise<void> {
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

  //   const res3 = await connection.get(
  //     `notification/fcm-token/${user._id}`,
  //   );
  //   console.log('User fcm token', res3.data[0].tokens);
  // };

  // useEffect(() => {
  //   requestUserPermission();
  //   getToken();
  // }, [user]);

  // Fetch data focus to the screen
  useFocusEffect(
    useCallback(() => {
      getAvgRate();
      fetchDataFromDB();

      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [fetchDataFromDB]),
  );

  // Logout function
  const logOut = async function () {
    try {
      navigation.navigate('OnBoarding');
      connection.logout();
    } catch (error) {
      console.error('Error clearing app data.');
    }
  };

  // Render loading indicator while initial data is loading
  if (isLoading) {
    return (
      <View className="items-center justify-center flex-1 bg-white">
        <ActivityIndicator size="large" color={Colors.PrimaryBlue} />
        <Text className="mt-2 text-primaryBlue">{t('Loading...')}</Text>
      </View>
    );
  } else {
    return (
      <SafeAreaView>
        <StatusBar
          backgroundColor={Colors.SecondaryBlue}
          barStyle={'dark-content'}
        />
        <ScrollView
          keyboardShouldPersistTaps={'handled'}
          className=" bg-white"
          showsVerticalScrollIndicator={false}>
          {/* Upper Part */}
          <View
            className="bg-secondaryBlue static flex-col pt-5 pb-10 pr-5"
            style={{paddingHorizontal: RPW(6)}}>
            <View className="flex flex-row justify-end space-x-5">
              <Pressable
                onPress={() => {
                  navigation.navigate('Notification');
                }}>
                <Icon name="bell" size={20} color={Colors.PrimaryWhite} />
              </Pressable>

              <Pressable>
                <Icon
                  name="ellipsis-vertical"
                  size={20}
                  color={Colors.PrimaryWhite}
                />
              </Pressable>
            </View>
            <View className="flex flex-row pt-10 justify-around">
              {/* Profile Image */}
              <View>
                {details.profilePic === undefined ? (
                  <Image
                    source={require('../../assets/app-images/emptyProfile.jpg')}
                    className="w-24 h-24 rounded-full"
                  />
                ) : (
                  <Image
                    source={{uri: details.profilePic}}
                    className="w-24 h-24 rounded-full"
                  />
                )}
              </View>

              {/* Tasker Details */}
              <View className="basis-4/6">
                <Text className="text-lg font-bold text-primaryWhite">
                  {details.firstName} {details.lastName}
                </Text>
                <Text className="text-base text-primaryWhite">
                  {serviceDetails.subServiceCategory === undefined
                    ? 'Service Type'
                    : getMasterDataValue(serviceDetails.subServiceCategory)}
                </Text>
                <View className="flex flex-row space-x-5">
                  <View className="pr-5 border-r-2 border-primaryWhite flex flex-row space-x-2">
                    <View className="pt-1">
                      <Icon
                        name="location-dot"
                        color={Colors.PrimaryWhite}
                        size={10}
                      />
                    </View>

                    <Text className="text-primaryWhite text-sm ">
                      {getMasterDataValue(details.homeTown)}
                    </Text>
                  </View>

                  <View className="flex flex-row space-x-2 items-center">
                    <AntDesign
                      name="star"
                      color={Colors.PrimaryYellow}
                      size={14}
                    />
                    <Text className="text-primaryWhite text-sm">{avgRate}</Text>
                  </View>
                </View>

                <View className="flex flex-row pt-5 justify-end">
                  <Pressable
                    onPress={() => {
                      navigation.navigate('Reviews');
                    }}>
                    <View className="bg-white p-1">
                      <Text className="text-secondaryBlue">
                        {t('Reviews & Ratings')}
                      </Text>
                    </View>
                  </Pressable>
                </View>
              </View>
            </View>
          </View>

          {/* Lower Part */}
          <View
            style={{marginHorizontal: RPW(2), marginBottom: RPW(50)}}
            className="pt-10">
            {/* Personal Details */}
            <TouchableOpacity
              className="flex-row items-center justify-between bg-white p-2.5 rounded-2xl mx-2 mt-2 pb-5 border-b border-neutral-400"
              onPress={() => {
                if (serviceDetails.serviceType === 'individual') {
                  navigation.navigate('PersonalDetails');
                } else {
                  navigation.navigate('BusinessDetails');
                }
              }}>
              <View className="w-9 items-center">
                <Icon name="user" size={20} color={Colors.SecondaryBlue} />
              </View>
              <View className="flex-1 justify-center ">
                <Text className="font-normal text-black text-lg">
                  {serviceDetails.serviceType === 'individual'
                    ? t('Personal Details')
                    : t('Business Details')}
                </Text>
              </View>
              <View className="w-9 items-center">
                <Icon
                  name="angle-right"
                  size={20}
                  color={Colors.SecondaryBlue}
                />
              </View>
            </TouchableOpacity>

            {/* Financial Details */}
            {/* <TouchableOpacity
              className="flex-row items-center justify-between bg-white p-2.5 rounded-2xl mx-2 mt-2 pb-5 border-b border-neutral-400"
              onPress={() => {
                navigation.navigate('FinancialDetails');
              }}>
              <View className="w-9 items-center">
                <Icon
                  name="money-check-dollar"
                  size={20}
                  color={Colors.SecondaryBlue}
                />
              </View>
              <View className="flex-1 justify-center ">
                <Text className="font-normal text-black text-lg">
                  {t('Financial Details')}
                </Text>
              </View>
              <View className="w-9 items-center">
                <Icon
                  name="angle-right"
                  size={20}
                  color={Colors.SecondaryBlue}
                />
              </View>
            </TouchableOpacity> */}

            {/* Service Details */}
            <TouchableOpacity
              className="flex-row items-center justify-between bg-white p-2.5 rounded-2xl mx-2 mt-2 pb-5 border-b border-neutral-400"
              onPress={() => {
                if (serviceDetails.serviceType === 'individual') {
                  navigation.navigate('ServiceDetails');
                } else {
                  navigation.navigate('ServiceDetails');
                }
              }}>
              <View className="w-9 items-center">
                <Icon
                  name="screwdriver-wrench"
                  size={20}
                  color={Colors.SecondaryBlue}
                />
              </View>
              <View className="flex-1 justify-center ">
                <Text className="font-normal text-black text-lg">
                  {t('Service Details')}
                </Text>
              </View>
              <View className="w-9 items-center">
                <Icon
                  name="angle-right"
                  size={20}
                  color={Colors.SecondaryBlue}
                />
              </View>
            </TouchableOpacity>

            {/* Settings
            <TouchableOpacity
              className="flex-row items-center justify-between bg-white p-2.5 rounded-2xl mx-2 mt-2 pb-5 border-b border-neutral-400"
              onPress={() => {}}>
              <View className="w-9 items-center">
                <Icon name="gear" size={20} color={Colors.SecondaryBlue} />
              </View>
              <View className="flex-1 justify-center ">
                <Text className="font-normal text-black text-lg">
                  {t('Settings')}
                </Text>
              </View>
              <View className="w-9 items-center">
                <Icon
                  name="angle-right"
                  size={20}
                  color={Colors.SecondaryBlue}
                />
              </View>
            </TouchableOpacity> */}

            {/* Language */}
            <TouchableOpacity
              className="flex-row items-center justify-between bg-white p-2.5 rounded-2xl mx-2 mt-2 pb-5 border-b border-neutral-400"
              onPress={() => {
                navigation.navigate('LanguageSelectionScreen');
              }}>
              <View className="w-9 items-center">
                <Icon name="globe" size={20} color={Colors.SecondaryBlue} />
              </View>
              <View className="flex-1 justify-center ">
                <Text className="font-normal text-black text-lg">
                  {t('Language')}
                </Text>
              </View>
              <View className="w-9 items-center">
                <Icon
                  name="angle-right"
                  size={20}
                  color={Colors.SecondaryBlue}
                />
              </View>
            </TouchableOpacity>

            {/* Privacy Policy */}
            <TouchableOpacity
              className="flex-row items-center justify-between bg-white p-2.5 rounded-2xl mx-2 mt-2 pb-5 border-b border-neutral-400"
              onPress={() => {
                navigation.navigate('PrivacypolicyScreen');
              }}>
              <View className="w-9 items-center">
                <AntDesign
                  name="solution1"
                  size={20}
                  color={Colors.SecondaryBlue}
                />
              </View>
              <View className="flex-1 justify-center ">
                <Text className="font-normal text-black text-lg">
                  {t('Privacy and Policy')}
                </Text>
              </View>
              <View className="w-9 items-center">
                <Icon
                  name="angle-right"
                  size={20}
                  color={Colors.SecondaryBlue}
                />
              </View>
            </TouchableOpacity>

            {/* Terms of Use */}
            <TouchableOpacity
              className="flex-row items-center justify-between bg-white p-2.5 rounded-2xl mx-2 mt-2 pb-5 border-b border-neutral-400"
              onPress={() => {
                navigation.navigate('TermsOfUseScreen');
              }}>
              <View className="w-9 items-center">
                <AntDesign
                  name="infocirlceo"
                  size={20}
                  color={Colors.SecondaryBlue}
                />
              </View>
              <View className="flex-1 justify-center ">
                <Text className="font-normal text-black text-lg">
                  {t('Terms of Use')}
                </Text>
              </View>
              <View className="w-9 items-center">
                <Icon
                  name="angle-right"
                  size={20}
                  color={Colors.SecondaryBlue}
                />
              </View>
            </TouchableOpacity>

            {/* Contact Us */}
            <TouchableOpacity
              className="flex-row items-center justify-between bg-white p-2.5 rounded-2xl mx-2 mt-2 pb-5 border-b border-neutral-400"
              onPress={() => {
                navigation.navigate('ContactUs');
              }}>
              <View className="w-9 items-center">
                <AntDesign
                  name="phone"
                  size={20}
                  color={Colors.SecondaryBlue}
                />
              </View>
              <View className="flex-1 justify-center ">
                <Text className="font-normal text-black text-lg">
                  {t('Contact Us')}
                </Text>
              </View>
              <View className="w-9 items-center">
                <Icon
                  name="angle-right"
                  size={20}
                  color={Colors.SecondaryBlue}
                />
              </View>
            </TouchableOpacity>

            {/* Log out */}
            <TouchableOpacity
              className="flex-row items-center justify-between bg-white p-2.5 rounded-2xl mx-2 mt-2 pb-5"
              onPress={logOut}>
              <View className="w-9 items-center">
                <Icon
                  name="arrow-right-from-bracket"
                  size={20}
                  color={Colors.SecondaryRed}
                />
              </View>
              <View className="flex-1 justify-center ">
                <Text className="font-normal text-red-500 text-lg">
                  {t('Log out')}
                </Text>
              </View>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </SafeAreaView>
    );
  }
};
