import {Screen, useNav} from '../../navigation/RootNavigation';
import {
  ScrollView,
  View,
  Dimensions,
  Pressable,
  Linking,
  ActivityIndicator,
} from 'react-native';
import {Image, Text, Button} from '../../components/rneui';
import React, {useEffect, useState} from 'react';
import {useTranslation} from 'react-i18next';
import {createMaterialTopTabNavigator} from '@react-navigation/material-top-tabs';
import Icon from 'react-native-vector-icons/FontAwesome6';
import {Colors} from '../../utils/Colors';
import {SafeAreaView} from 'react-native-safe-area-context';
import {ReviewDetails} from '../../data/ReviewDetails';
import {useConnection, useUser} from '@sezenta/react-native-connection';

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
  const user = useUser();
  const {t} = useTranslation();
  const connection = useConnection();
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
    noOfReviews: 0,
    rating: 0,
  });
  //const [serviceDetails, setServiceDetails] = useState({});

  // Get tasker profile data
  useEffect(() => {
    try {
      const res = connection.get(`tasker/${route.params.taskerID}`);
      res.then(response => {
        setTaskerDetails(response.data);
        console.log(response.data);
      });
      setIsLoading(false);
    } catch (e) {
      console.log('Error ', e);
    }
  }, [connection, route.params.taskerID]);

  // Navigate to the phone call app
  const makeCall = () => {
    let phone = String(taskerDetails.phone);
    let formattedPhoneNumber = `tel:${phone}`;
    Linking.openURL(formattedPhoneNumber);
  };

  const AboutList = () => {
    return (
      <ScrollView className="flex-1 bg-white pt-5">
        <Text className="text-sm">
          {taskerDetails.description === undefined
            ? 'No description added'
            : taskerDetails.description}
        </Text>
      </ScrollView>
    );
  };

  const Reviews = () => {
    return (
      <ScrollView
        className="flex-1 h-[100vh] bg-white pt-5 "
        showsVerticalScrollIndicator={false}>
        {ReviewDetails.map((item: any) => (
          <View className="border-b border-black mb-5 p-5">
            <View className="flex flex-row space-x-2">
              <Image
                className="h-6 w-6  rounded-full "
                source={item.profilePhoto}
              />
              <Text className="text-sm font-semibold">{item.clientName}</Text>
            </View>
            <Text className="text-sm pt-2">{item.comment}</Text>
            <View className="flex flex-row justify-between pt-2">
              <Text className="text-primaryGrey text-xs">{item.time}</Text>
              <Pressable>
                <Icon name="heart" color={Colors.SecondaryRed} size={20} />
              </Pressable>
            </View>
          </View>
        ))}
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
          <View className="flex flex-row justify-between ">
            <View className="flex flex-row justify-start space-x-3">
              <View>
                <Image
                  className="h-20 w-20  rounded-full "
                  source={require('../../assets/app-images/tasker.jpg')}
                />
              </View>
              <View className="flex flex-col">
                <Text className="font-semibold text-sm">
                  {taskerDetails.firstName} {taskerDetails.lastName}
                </Text>
                <View className="flex flex-row space-x-2">
                  <View className="pt-1">
                    <Icon name="star" color={Colors.PrimaryYellow} />
                  </View>
                  <Text className="text-primaryYellow text-sm">
                    {taskerDetails.rating}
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

            <View className="flex flex-row space-x-5">
              <Pressable
                onPress={() => {
                  navigation.navigate(
                    'ChatScreen',
                    {
                      currentUser: user.phone,
                      otherUser: taskerDetails.phone,
                    }, // route to the chat screen to identify the relevant receiver and sender,
                  );
                }}>
                <Icon name="message" color={Colors.SecondaryBlue} size={20} />
              </Pressable>
              <Pressable onPress={makeCall}>
                <Icon name="phone" color={Colors.SecondaryBlue} size={20} />
              </Pressable>
            </View>
          </View>

          <View className="pt-10 flex flex-col">
            <View className="flex flex-row space-x-12 justify-center">
              <View className="flex flex-row space-x-3 align-middle">
                <View className="pt-2">
                  <Icon
                    name="location-dot"
                    size={20}
                    color={Colors.SecondaryBlue}
                  />
                </View>
                <View className="flex flex-col">
                  <Text className="text-sm">{t('location')}</Text>
                  <Text className="text-sm font-medium">
                    {taskerDetails.homeTown}
                  </Text>
                </View>
              </View>

              <View>
                <View className="flex flex-row space-x-3">
                  <View className="pt-2">
                    <Icon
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
              </View>
            </View>

            <View className="flex flex-row space-x-12 justify-center pt-8">
              <View className="flex flex-row space-x-3 align-middle">
                <View className="pt-2">
                  <Icon name="tags" size={20} color={Colors.SecondaryBlue} />
                </View>
                <View className="flex flex-col">
                  <Text className="text-sm">{t('price')}</Text>
                  <Text className="text-sm font-medium">
                    can be negotiable{' '}
                    {/* {taskerDetails.taskerInfo[0].price} */}
                  </Text>
                </View>
              </View>

              <View>
                <View className="flex flex-row space-x-3">
                  <View className="pt-2">
                    <Icon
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
          </View>

          {/* Top Tab Navigator */}
          <View className="flex-1 -mt-10 pt-20">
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
              setLoading(true);
              navigation.navigate('Scheduling');
              setLoading(false);
            }}
            secondary
          />
        </View>
      </SafeAreaView>
    );
  }
};
