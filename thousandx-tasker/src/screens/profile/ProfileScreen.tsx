import {
  View,
  Dimensions,
  Pressable,
  ScrollView,
  StatusBar,
  TouchableOpacity,
  ActivityIndicator,
  BackHandler,
} from 'react-native';
import React, { useCallback, useEffect, useState } from 'react';
import { Text, Image } from '../../components/rneui';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';
import Icon from 'react-native-vector-icons/FontAwesome6';
import { Colors } from '../../utils/Colors';
import { Screen, useNav } from '../../navigation/RootNavigation';
import { useConnection, useUser } from '@sezenta/react-native-connection';
import { useMasterData } from '../../common/MasterData';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect } from '@react-navigation/native';

// Get screen dimension
const screenWidth = Dimensions.get('window').width;

// RPH is a function to set responsive width
const RPW = (percentage: number) => {
  return (percentage / 100) * screenWidth;
};

//Screen<'Profile'>
export const ProfileScreen = () => {

  // const {role} = route.params;

  const user = useUser();
  const navigation = useNav(); // Navigation in stance
  const { t } = useTranslation(); // Translation function
  const connection = useConnection();
  const { getMasterDataValue } = useMasterData();
  const [isLoading, setIsLoading] = useState<boolean>(true); // Loading state for initial data fetch
  const [image, setImage] = useState<string>();
  const [avgRate, setAvgRate] = useState<number>();
  const [details, setDetails] = useState({
    phone: '',
    status: '',
    firstName: '',
    lastName: '',
    district: '',
    homeTown: '',
    email: '',
    subServiceCategory: '',
    serviceType: '',
  });

  // Get average rating value
  useEffect(() => {
    try {
      const res = connection.get(`reviews/average_rate/${user._id}`);
      res.then(response => {
        setAvgRate(response.data);
      });
    } catch (e) {
      console.log(e);
    }
  }, [connection, user._id]);

  // Get user details from the database
  const fetchDataFromDB = useCallback(() => {
    try {
      //Get the current saved profile pic if available
      const res = connection.get(`tasker/${user._id}`);
      res.then(response => {
        const imageURL = response.data.profilePic;
        setImage(imageURL); //set image to the database saved s3 image url
        setDetails(response.data);
        setIsLoading(false);
      });
    } catch (e) {
      console.log(e);
    }
  }, [connection, user._id]);

  // Fetch data focus to the screen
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

  // Render loading indicator while initial data is loading
  if (isLoading) {
    return (
      <View className="flex-1 justify-center">
        <ActivityIndicator size={'large'} color={Colors.PrimaryBlack} />
        {/* <TouchableOpacity
      onPress={() => {
        
          if (role == 'individual') {
            navigation.navigate('IndividualServiceDetails');
          } else {
            navigation.navigate('BusinessServiceDetails');
          }
        
      }}
      >
        <Text>ServiceDetails</Text>
      </TouchableOpacity> */}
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
          className=" bg-white h-screen pb-100">
          <View className="bg-secondaryBlue static flex-col pt-5 pb-10 pr-5">
            <View className="flex flex-row justify-end space-x-5">
              <Pressable>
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
            <View className="flex flex-row space-x-10 pt-10">
              <View className="pl-7">
                {image === undefined ? (
                  <Image
                    source={require('../../assets/app-images/emptyProfile.jpg')}
                    className="w-24 h-24 rounded-full"
                  />
                ) : (
                  <Image
                    source={{ uri: image }}
                    className="w-24 h-24 rounded-full"
                  />
                )}
              </View>
              <View className="flex flex-col">
                <Text className="text-lg font-bold text-primaryWhite">
                  {details.firstName} {details.lastName}
                </Text>
                <Text className="text-base text-primaryWhite">
                  {details.subServiceCategory === undefined
                    ? 'Service Type'
                    : details.subServiceCategory}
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

                  <View className="flex flex-row space-x-2">
                    <View className="pt-1">
                      <Icon
                        name="star"
                        color={Colors.PrimaryYellow}
                        size={10}
                      />
                    </View>
                    <Text className="text-primaryWhite text-sm">{avgRate}</Text>
                  </View>
                </View>

                <View className="flex flex-row justify-end pt-5">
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
          <View
            style={{ marginHorizontal: RPW(6), marginBottom: RPW(50) }}
            className="pt-10 pb-50">
            <TouchableOpacity
              className="flex-row items-center justify-between bg-white p-2.5 rounded-2xl mx-2 mt-2 pb-5 border-b border-neutral-400"
              onPress={() => {
                navigation.navigate('PersonalDetails');
              }}>
              <View className="w-9 items-center">
                <Icon name="user" size={20} color={Colors.SecondaryBlue} />
              </View>
              <View className="flex-1 justify-center ">
                <Text className="font-normal text-black text-lg">
                  {t('Personal Details')}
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

            <TouchableOpacity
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
            </TouchableOpacity>

            <TouchableOpacity
              className="flex-row items-center justify-between bg-white p-2.5 rounded-2xl mx-2 mt-2 pb-5 border-b border-neutral-400"
              onPress={() => {
                if (details.serviceType === 'individual') {
                  navigation.navigate('IndividualServiceDetails')
                }
                else { navigation.navigate('BusinessServiceDetails') }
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

            <TouchableOpacity
              className="flex-row items-center justify-between bg-white p-2.5 rounded-2xl mx-2 mt-2 pb-5 border-b border-neutral-400"
              onPress={() => {
                // Navigating to manage address screen
                //navigation.navigate('AddressManage');
              }}>
              <View className="w-9 items-center">
                <Icon
                  name="phone-volume"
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

            <TouchableOpacity
              className="flex-row items-center justify-between bg-white p-2.5 rounded-2xl mx-2 mt-2 pb-5 border-b border-neutral-400"
              onPress={() => { }}>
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
            </TouchableOpacity>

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

            <TouchableOpacity
              className="flex-row items-center justify-between bg-white p-2.5 rounded-2xl mx-2 mt-2 pb-5"
              onPress={clearAppData}>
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
