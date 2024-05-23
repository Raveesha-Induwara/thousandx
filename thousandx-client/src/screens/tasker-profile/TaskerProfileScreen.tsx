import {Screen, useNav} from '../../navigation/RootNavigation';
import {
  ScrollView,
  View,
  Dimensions,
  Pressable,
  Linking,
  ActivityIndicator,
  StyleSheet,
  Alert,
} from 'react-native';
import {Image, Text, Button} from '../../components/rneui';
import React, {useEffect, useState} from 'react';
import {useTranslation} from 'react-i18next';
import {createMaterialTopTabNavigator} from '@react-navigation/material-top-tabs';
import Icon from 'react-native-vector-icons/FontAwesome';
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
    profilePic: '',
    noOfReviews: 0,
    averageRate: 0,
  });
  const [reviewList, setReviewList] = useState<Array<object>>([]);

  // Get tasker profile data
  useEffect(() => {
    try {
      const res = connection.get(`tasker/${route.params.taskerID}`);
      res.then(response => {
        setTaskerDetails(response.data);
      });
    } catch (e) {
      console.log('Error ', e);
    }
  }, [connection, route.params.taskerID]);

  // Get reviews list
  useEffect(() => {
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
      'Log into the app first.',
      'Do you wish to register or log in to 1000X?',
      [
        {
          text: 'No',
          onPress: () => null,
          style: 'cancel',
        },
        {
          text: 'Yes',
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
          <Text className="text-sm mt-10 text-center">
            No description added
          </Text>
        ) : (
          <Text className="text-sm mt-10">{taskerDetails.description}</Text>
        )}
      </View>
    );
  };

  const Reviews = () => {
    return (
      <ScrollView
        className="flex-1 bg-white pt-5 "
        showsVerticalScrollIndicator={false}>
        {reviewList.length === 0 ? (
          <View className="justify-center mt-10">
            <Text className="text-sm text-center">No any reviews</Text>
          </View>
        ) : (
          reviewList.map((item: any) => (
            <View className="border-b border-black mb-5 p-5">
              <View className="flex flex-row">
                {item.clientID.profilePic === undefined ? (
                  <Image
                    source={require('../../assets/app-images/emptyProfile.jpg')}
                    style={styles.Image}
                  />
                ) : (
                  <Image
                    source={{uri: item.clientID.profilePic}}
                    style={styles.Image}
                  />
                )}
                <View className="justify-center ml-4">
                  <Text className="text-sm font-semibold">
                    {item.clientID.firstName} {item.clientID.lastName}
                  </Text>
                  <View className="flex flex-row">
                    <Text className="text-sm mr-1 text-primaryYellow font-bold">
                      {item.rate}
                    </Text>
                    <StarRatingDisplay rating={item.rate} starSize={20} />
                  </View>
                </View>
              </View>
              <Text className="text-sm pt-2">{item.comment}</Text>
              <Text className="mt-2 text-primaryGrey text-xs">{item.date}</Text>
            </View>
          ))
        )}
      </ScrollView>
    );
  };

  if (isLoading) {
    return (
      <View className="flex-1 justify-center">
        <ActivityIndicator size={'large'} color={Colors.PrimaryBlack} />
      </View>
    );
  } else {
    return (
      <SafeAreaView className="flex-1 bg-white">
        <View className="my-5 flex-1 pb-2" style={{marginHorizontal: RPW(6)}}>
          {/* Takser details top section */}
          <View className="flex flex-row justify-between ">
            <View className="flex flex-row justify-start space-x-3">
              <View>
                {taskerDetails.profilePic === undefined ? (
                  <Image
                    source={require('../../assets/app-images/emptyProfile.jpg')}
                    style={{width: RPW(18), height: RPW(18), borderRadius: 50}}
                  />
                ) : (
                  <Image
                    source={{uri: taskerDetails.profilePic}}
                    style={{width: RPW(18), height: RPW(18), borderRadius: 50}}
                  />
                )}
              </View>
              <View className="flex flex-col">
                <Text className="font-semibold text-base">
                  {taskerDetails.firstName} {taskerDetails.lastName}
                </Text>
                <View className="my-1 flex flex-row space-x-3 items-center">
                  <Icon name="star" size={18} color={Colors.PrimaryYellow} />
                  <Text className="text-primaryYellow text-base font-medium">
                    {taskerDetails.averageRate}
                  </Text>
                  <Text className="text-primaryBlue text-sm">
                    {taskerDetails.noOfReviews} Reviews
                  </Text>
                </View>
                <Text className="text-sm font-medium">
                  {taskerDetails.serviceCategory}
                </Text>
              </View>
            </View>

            <View className="flex flex-row space-x-8">
              <Pressable
                onPress={() => {
                  user === undefined
                    ? HandleUserLogin()
                    : navigation.navigate('ChatScreen', {
                        phone: taskerDetails.phone,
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
          <View className="mt-10 flex flex-row flex-wrap">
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
                  <Text className="text-sm font-medium">
                    can be negotiable{' '}
                    {/* {taskerDetails.taskerInfo[0].price} */}
                  </Text>
                </View>
              </View>
            </View>

            <View className="basis-1/2 items-center">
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
                    {taskerDetails.subServiceCategory}
                  </Text>
                </View>
              </View>

              <View className="flex flex-row mb-5 space-x-3">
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
                    10 {/* {taskerDetails.taskerInfo[0].completedJobCount} */}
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
                  fontSize: 16,
                  letterSpacing: 0.5,
                  fontWeight: 'bold',
                  textTransform: 'none',
                },
                tabBarInactiveTintColor: Colors.PrimaryBlack,
                tabBarStyle: {
                  marginTop: 0,
                  elevation: 0,
                  shadowColor: Colors.PrimaryWhite,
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
        {/* Button */}
        <View
          className="mb-5 bg-white static"
          style={{marginHorizontal: RPW(6)}}>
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
    width: RPW(10),
    height: RPW(10),
    borderRadius: 50,
    resizeMode: 'cover',
  },
});
