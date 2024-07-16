import {Screen, useNav} from '../../navigation/RootNavigation';
import {
  ScrollView,
  View,
  Dimensions,
  Pressable,
  Linking,
  ActivityIndicator,
  Alert,
  StyleSheet,
} from 'react-native';
import {Image, Text, Button} from '../../components/rneui';
import React, {useEffect, useState} from 'react';
import {useTranslation} from 'react-i18next';
import {createMaterialTopTabNavigator} from '@react-navigation/material-top-tabs';
import Icon from 'react-native-vector-icons/AntDesign';
import FontAwesome from 'react-native-vector-icons/FontAwesome6';
import {Colors} from '../../utils/Colors';
import {SafeAreaView} from 'react-native-safe-area-context';
import {StarRatingDisplay} from 'react-native-star-rating-widget';
import {useConnection, useUser} from '@sezenta/react-native-connection';
import {useMasterData} from '../../common/MasterData';

// Get screen dimension
const screenWidth = Dimensions.get('window').width;
const screenHeight = Dimensions.get('window').height;
const Tab = createMaterialTopTabNavigator();

// RPH and RPW are functions to set responsive width and height
const RPW = (percentage: number) => {
  return (percentage / 100) * screenWidth;
};

const RPH = (percentage: number) => {
  return (percentage / 100) * screenHeight;
};

export const TaskerProfileScreen: Screen<'TaskerProfile'> = ({route}) => {
  const navigation = useNav();
  const {t} = useTranslation();
  const user = useUser();
  const connection = useConnection();
  const {getMasterDataValue} = useMasterData();
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [loading, setLoading] = useState<boolean>(false);
  const [taskerDetails, setTaskerDetails] = useState({
    phone: '',
    status: '',
    firstName: '',
    lastName: '',
    district: '',
    homeTown: '',
    description: '',
    serviceCategory: '',
    subServiceCategory: '',
    serviceCharge: '',
    profilePic: undefined,
    noOfReviews: 0,
    averageRate: 0,
    completeJobs: 0,
  });
  const [reviewList, setReviewList] = useState<Array<object>>([]);

  // Get tasker profile data
  useEffect(() => {
    setIsLoading(true);
    try {
      const res = connection.get(`tasker/all_details/${route.params.taskerID}`);
      res.then(response => {
        setTaskerDetails(response.data);
      });
    } catch (e) {
      console.log('Error ', e);
    } finally {
      setIsLoading(false);
    }
  }, [connection, route.params.taskerID]);

  // Get reviews list
  useEffect(() => {
    setIsLoading(true);
    try {
      const res = connection.get(`reviews/${route.params.taskerID}`);
      res.then(response => {
        setReviewList(response.data);
      });
    } catch (e) {
      console.log(e);
    } finally {
      setIsLoading(false);
    }
  }, [connection, route.params.taskerID]);

  // Check whether user is already login or not
  const HandleUserLogin = () => {
    Alert.alert(
      t('Log into the app first.'),
      t('Do you wish to register or log in to 1000X?'),
      [
        {
          text: t('No'),
          onPress: () => null,
          style: 'cancel',
        },
        {
          text: t('Yes'),
          onPress: () => navigation.navigate('Welcome'),
        },
      ],
    );
    return true;
  };

  // Navigate to the phone call app
  const makeCall = () => {
    let phone = String(taskerDetails.phone);
    let formattedPhoneNumber = `tel:${phone}`;
    Linking.openURL(formattedPhoneNumber);
  };

  const AboutList = () => {
    return (
      <View className="flex-1 bg-white">
        {taskerDetails.description === undefined ? (
          <Text className="mx-1 mt-10 text-sm text-center">
            {t('No description added')}
          </Text>
        ) : (
          <Text className="mt-10 text-sm leading-6 text-justify">
            {taskerDetails.description}
          </Text>
        )}
      </View>
    );
  };

  const Reviews = () => {
    return (
      <ScrollView
        className="flex-1 py-5 bg-white "
        showsVerticalScrollIndicator={false}
        showsHorizontalScrollIndicator={false}
        scrollEnabled={false}>
        {reviewList.length === 0 ? (
          <View className="justify-center mt-10">
            <Text className="text-sm text-center">No any reviews</Text>
          </View>
        ) : (
          reviewList.map((item: any) => (
            <View
              className="px-5 py-2 mb-5 border-b border-gray-400"
              key={item._id}>
              <View className="flex flex-row">
                {item.clientID?.profilePic === undefined ? (
                  <Image
                    source={require('../../assets/app-images/emptyProfile.jpg')}
                    className="w-8 h-8 rounded-full"
                    style={styles.Image}
                  />
                ) : (
                  <Image
                    source={{uri: item.clientID.profilePic}}
                    className="w-8 h-8 rounded-full"
                  />
                )}
                <View className="justify-center ml-4">
                  <Text className="text-sm font-semibold">
                    {item.clientID?.firstName} {item.clientID?.lastName}
                  </Text>
                  <View className="flex flex-row">
                    <Text className="mr-1 text-sm font-bold text-primaryYellow">
                      {item.rate}
                    </Text>
                    <StarRatingDisplay rating={item.rate} starSize={20} />
                  </View>
                </View>
              </View>
              <Text className="pt-2 text-sm">{item.comment}</Text>
              <Text className="mt-2 text-xs text-primaryGrey">{item.date}</Text>
            </View>
          ))
        )}
      </ScrollView>
    );
  };

  if (isLoading) {
    return (
      <View className="items-center justify-center flex-1 bg-white">
        <ActivityIndicator size="large" color={Colors.PrimaryBlue} />
        <Text className="mt-2 text-primaryBlue">Loading...</Text>
      </View>
    );
  } else {
    return (
      <SafeAreaView className="flex-1 bg-white">
        <ScrollView
          className=""
          showsHorizontalScrollIndicator={false}
          showsVerticalScrollIndicator={false}>
          <View className="flex-1 pb-2 my-5" style={{marginHorizontal: RPW(6)}}>
            {/* Takser details top section */}
            <View className="flex flex-row justify-between ">
              <View className="flex flex-row justify-start space-x-3">
                <View>
                  {taskerDetails.profilePic === undefined ? (
                    <Image
                      source={require('../../assets/app-images/emptyProfile.jpg')}
                      className="rounded-full w-14 h-14"
                      style={styles.Image}
                    />
                  ) : (
                    <Image
                      source={{uri: taskerDetails.profilePic}}
                      className="rounded-full w-14 h-14"
                    />
                  )}
                </View>
                <View className="flex flex-col basis-1/2">
                  <Text className="text-base font-semibold">
                    {taskerDetails.firstName} {taskerDetails.lastName}
                  </Text>
                  <Text className="text-sm font-medium text-primaryGrey">
                    {getMasterDataValue(taskerDetails.serviceCategory)}
                  </Text>
                  <View className="flex flex-row items-center my-1 space-x-2">
                    <Icon name="star" size={16} color={Colors.PrimaryYellow} />
                    <Text className="text-base font-bold text-SecondaryYellow">
                      {taskerDetails.averageRate}
                    </Text>
                    <Text className="text-sm text-secondaryBlue">
                      {'('} {taskerDetails.noOfReviews} Reviews {')'}
                    </Text>
                  </View>
                </View>
              </View>

              <View className="flex flex-row space-x-8">
                <Pressable
                  onPress={() => {
                    user === undefined
                      ? HandleUserLogin()
                      : navigation.navigate('ChatScreen', {
                          phone: taskerDetails.phone,
                          name:
                            `${taskerDetails.firstName}` +
                            ' ' +
                            ` ${
                              taskerDetails.lastName
                                ? `${taskerDetails.lastName}`
                                : ''
                            }`,
                          imageUrl: taskerDetails.profilePic,
                        });
                  }}>
                  <FontAwesome
                    name="message"
                    color={Colors.SecondaryBlue}
                    size={20}
                  />
                </Pressable>
                <Pressable onPress={makeCall}>
                  <FontAwesome
                    name="phone"
                    color={Colors.SecondaryBlue}
                    size={20}
                  />
                </Pressable>
              </View>
            </View>

            {/* Tasker details middle section */}
            <View className="flex flex-row flex-wrap mt-10">
              <View className="basis-1/2">
                <View className="flex flex-row mb-8 space-x-3">
                  <View className="pt-2">
                    <FontAwesome
                      name="location-dot"
                      size={20}
                      color={Colors.SecondaryBlue}
                    />
                  </View>
                  <View className="flex flex-col">
                    <Text className="text-sm">{t('location')}</Text>
                    <Text className="text-sm font-medium">
                      {getMasterDataValue(taskerDetails.homeTown)}
                    </Text>
                  </View>
                </View>

                {/* service charge */}
                <View className="flex flex-row mb-5 space-x-3">
                  <View className="pt-2">
                    <FontAwesome
                      name="tags"
                      size={20}
                      color={Colors.SecondaryBlue}
                    />
                  </View>
                  <View className="flex flex-col">
                    <Text className="text-sm">{t('price')}</Text>
                    {taskerDetails.serviceCharge !== undefined ? (
                      <Text className="text-sm font-medium">
                        {taskerDetails.serviceCharge}
                      </Text>
                    ) : (
                      <Text className="text-sm font-medium">
                        {t('negotiable')}
                      </Text>
                    )}
                  </View>
                </View>
              </View>

              {/* sub service category */}
              <View className=" basis-1/2">
                <View className="flex flex-row mb-8 space-x-3">
                  <View className="pt-2">
                    <FontAwesome
                      name="toolbox"
                      size={20}
                      color={Colors.SecondaryBlue}
                    />
                  </View>
                  <View className="flex flex-col">
                    <Text className="text-sm">{t('service')}</Text>
                    <Text className="text-sm font-medium">
                      {getMasterDataValue(taskerDetails.subServiceCategory)}
                    </Text>
                  </View>
                </View>

                {/* completed job count */}
                <View className="flex flex-row mb-5 space-x-3 ">
                  <View className="pt-2">
                    <FontAwesome
                      name="list-check"
                      size={20}
                      color={Colors.SecondaryBlue}
                    />
                  </View>
                  <View className="flex flex-col">
                    <Text className="text-sm">{t('jobs done')}</Text>
                    <Text className="text-sm font-medium">
                      {taskerDetails.completeJobs}
                    </Text>
                  </View>
                </View>
              </View>
            </View>

            {/* Top Tab Navigator */}
            <View className="flex-1 mt-2">
              <Tab.Navigator
                initialRouteName={t('About')}
                initialLayout={{width: RPW(100), height: RPH(50)}}
                screenOptions={{
                  tabBarActiveTintColor: Colors.SecondaryBlue,
                  tabBarLabelStyle: {
                    fontFamily: 'Poppins',
                    fontSize: 16,
                    letterSpacing: 0.5,
                    fontWeight: '600',
                    textTransform: 'none',
                  },
                  tabBarInactiveTintColor: Colors.PrimaryBlack,
                  tabBarStyle: {
                    marginTop: 0,
                    elevation: 1,

                    //shadowOpacity: 0.1,
                    //shadowColor: Colors.SecondaryGrey,
                  },

                  tabBarItemStyle: {},
                  tabBarIndicatorStyle: {height: 1},
                  tabBarPressColor: Colors.PrimaryLightGrey,
                  tabBarPressOpacity: 0.2,
                }}>
                <Tab.Screen name={t('About')} component={AboutList} />
                <Tab.Screen name={t('Reviews')} component={Reviews} />
              </Tab.Navigator>
            </View>
          </View>
        </ScrollView>
        {/* Button */}
        <View className="static mb-5" style={{marginHorizontal: RPW(6)}}>
          <Button
            title={t('Book Now')}
            loading={loading}
            onPress={() => {
              user === undefined
                ? HandleUserLogin()
                : (setLoading(true),
                  navigation.navigate('Scheduling', {
                    taskerID: route.params.taskerID,
                  }),
                  setLoading(false));
            }}
            secondary
          />
        </View>
      </SafeAreaView>
    );
  }
};

const styles = StyleSheet.create({
  Image: {
    borderWidth: 1,
    borderBlockColor: 'grey',
  },
});
