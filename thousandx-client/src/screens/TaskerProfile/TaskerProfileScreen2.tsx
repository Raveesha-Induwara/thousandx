import {Screen, useNav} from '../../navigation/RootNavigation';
import {
  ScrollView,
  View,
  Linking,
  Dimensions,
  FlatList,
  Pressable,
  StatusBar,
} from 'react-native';
import {Image, KeyboardAvoidingView, Text, Button} from '../../components/rneui';
import React, {useEffect, useState} from 'react';
import {useTranslation} from 'react-i18next';
import {createMaterialTopTabNavigator} from '@react-navigation/material-top-tabs';
import {Header} from '../../components/HeaderNav';
import Icon from 'react-native-vector-icons/FontAwesome6';
import {Colors} from '../../utils/Colors';
import TaskerDetails from '../../data/TaskerDetails';
import {SafeAreaView} from 'react-native-safe-area-context';
import {ReviewDetails} from '../../data/ReviewDetails';

const Tab = createMaterialTopTabNavigator();

export const TaskerProfileScreen2: Screen<'TaskerProfile2'> = () => {
  const navigation = useNav(); // Navigation instance
  const {t} = useTranslation(); // Translation function
  const [loading, setLoading] = useState<boolean>(false);
  const taskerDetails = new TaskerDetails(); // Tasker details data

  const [serviceDetails, setServiceDetails] = useState({});

  const gotoSchedulingScreen = () => {
    navigation.navigate('Scheduling');
  };

  const makeCall = () => {
    let phoneNumber = String(taskerDetails.taskerInfo[0].phoneNumber);
    let formattedPhoneNumber = 'tel:${phoneNumber}';
    Linking.openURL(formattedPhoneNumber);
  };

  // Get screen dimension
  const screenWidth = Dimensions.get('window').width;
  const screenHeight = Dimensions.get('window').height;

  // RPH and RPW are functions to set responsive width and height
  const RPW = (percentage: number) => {
    return (percentage / 100) * screenWidth;
  };

  const RPH = (percentage: number) => {
    return (percentage / 100) * screenHeight;
  };

  const AboutList = () => {
    return (
      <View className="flex-1 bg-white pt-5">
        <Text className="text-sm">
          {taskerDetails.taskerInfo[0].taskDescription}
        </Text>
      </View>
    );
  };

  const Reviews = () => {
    return (
      <ScrollView className="h-[100vh] bg-white pt-5">
        <FlatList
          data={ReviewDetails}
          renderItem={({item}) => (
            
             
                <View className="border-b border-black mb-5 p-5">
                  <View className="flex flex-row space-x-2">
                    <Image
                      className="h-6 w-6  rounded-full "
                      source={item.profilePhoto}
                    />
                    <Text className="text-sm font-semibold">
                      {item.clientName}
                    </Text>
                  </View>
                  <Text className="text-sm pt-2">{item.comment}</Text>
                  <View className="flex flex-row justify-between pt-2">
                    <Text className="text-primaryGrey text-xs">{item.time}</Text>
                    <Pressable>
                      <Icon
                        name="heart"
                        color={Colors.SecondaryRed}
                        size={20}></Icon>
                    </Pressable>
                  </View>
                </View>
             
            
          )}
        />
      </ScrollView>
    );
  };

  return (
    
    <ScrollView className="bg-white">
      <StatusBar
        backgroundColor={Colors.PrimaryWhite}
        barStyle={'dark-content'}
      />
      <SafeAreaView className="flex-1 h-screen bg-white">
        <View className="my-5 flex-1" style={{marginHorizontal: RPW(6)}}>
          {/* <View className="mt-5">
            <Header title={t('Tasker Profile')} />
          </View> */}

          <View className="flex flex-row justify-between ">
            <View className="flex flex-row justify-start space-x-3">
              <View>
                <Image
                  className="h-20 w-20  rounded-full "
                  source={require('../../assets/app-images/tasker.jpg')}
                />
              </View>
              <View className="flex flex-col">
                <Text className="font-bold text-sm">
                  {taskerDetails.taskerInfo[0].name}
                </Text>
                <View className="flex flex-row space-x-2">
                  <View className="pt-1">
                    <Icon name="star" color={Colors.PrimaryYellow}></Icon>
                  </View>
                  <Text className="text-primaryYellow text-sm">
                    {taskerDetails.taskerInfo[0].rating}
                  </Text>
                  <Text className="text-primaryBlue text-sm">
                    ( {taskerDetails.taskerInfo[0].reviewCount} reviews )
                  </Text>
                </View>
                <Text className="text-sm">
                  {taskerDetails.taskerInfo[0].task}
                </Text>
              </View>
            </View>

            <View className="flex flex-row space-x-5">
              <Pressable
                onPress={() => {
                  navigation.navigate('ChatScreen');
                }}>
                <Icon
                  name="message"
                  color={Colors.SecondaryBlue}
                  size={20}></Icon>
              </Pressable>
              <Pressable onPress={makeCall}>
                <Icon
                  name="phone"
                  color={Colors.SecondaryBlue}
                  size={20}></Icon>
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
                    color={Colors.SecondaryBlue}></Icon>
                </View>
                <View className="flex flex-col">
                  <Text className="text-sm">location</Text>
                  <Text className="text-sm font-semibold">
                    {taskerDetails.taskerInfo[0].location}
                  </Text>
                </View>
              </View>

              <View>
                <View className="flex flex-row space-x-3">
                  <View className="pt-2">
                    <Icon
                      name="toolbox"
                      size={20}
                      color={Colors.SecondaryBlue}></Icon>
                  </View>
                  <View className="flex flex-col">
                    <Text className="text-sm">service</Text>
                    <Text className="text-sm font-semibold">
                      {taskerDetails.taskerInfo[0].taskTitle}
                    </Text>
                  </View>
                </View>
              </View>
            </View>

            <View className="flex flex-row space-x-12 justify-center pt-8">
              <View className="flex flex-row space-x-3 align-middle">
                <View className="pt-2">
                  <Icon
                    name="tags"
                    size={20}
                    color={Colors.SecondaryBlue}></Icon>
                </View>
                <View className="flex flex-col">
                  <Text className="text-sm">price</Text>
                  <Text className="text-sm font-semibold">
                    {taskerDetails.taskerInfo[0].price}
                  </Text>
                </View>
              </View>

              <View>
                <View className="flex flex-row space-x-3">
                  <View className="pt-2">
                    <Icon
                      name="list-check"
                      size={20}
                      color={Colors.SecondaryBlue}></Icon>
                  </View>
                  <View className="flex flex-col">
                    <Text className="text-sm">jobs done</Text>
                    <Text className="text-sm font-semibold">
                      {taskerDetails.taskerInfo[0].completedJobCount}
                    </Text>
                  </View>
                </View>
              </View>
            </View>
          </View>

          {/* Top Tab Navigator */}
          <View className="flex-1 -mt-10 pt-20">
            <Tab.Navigator
              initialRouteName="About"
              initialLayout={{width: RPW(100), height: RPH(50)}}
              screenOptions={{
                tabBarActiveTintColor: Colors.SecondaryBlue,
                //tabBarContentContainerStyle: {flexBasis: 1},
                // tabBarShowLabel: false,
                tabBarLabelStyle: {
                  //color: Colors.PrimaryBlack,
                  //fontFamily: FontFamily,
                  fontSize: 16,
                  letterSpacing: 0.5,
                  fontWeight: 'bold',
                  textTransform: 'none',
                },
                tabBarInactiveTintColor: Colors.PrimaryBlack,
                tabBarStyle: {
                  marginTop: 0,
                  elevation: 0,
                  //backgroundColor: Colors.PrimaryLightGrey,
                  shadowColor: Colors.PrimaryWhite,
                  //marginHorizontal: 20,
                  //borderRadius: 25,
                  //marginHorizontal: 10,
                },

                tabBarItemStyle: {},
                //tabBarGap: 1,
                tabBarIndicatorStyle: {height: 1},
                tabBarPressColor: Colors.PrimaryLightGrey,
                tabBarPressOpacity: 0.2,
              }}>
              <Tab.Screen
                name="About"
                component={AboutList}
                options={{
                  tabBarLabel: 'About',
                }}
              />
              <Tab.Screen name="Reviews" component={Reviews} />
            </Tab.Navigator>
          </View>

          {/* <View className="flex flex-row justify-center">
            <View className="mb-8 mt-10">
              <Button
                title={t('Book now')}
                buttonStyle={{
                  width: RPW(75),
                  backgroundColor: Colors.SecondaryBlue,
                  // marginHorizontal: RPW(8),
                  marginVertical: RPH(6),
                }}
                onPress={() => {
                  navigation.navigate('Scheduling');
                }}
              />
            </View>
          </View> */}
        </View>
      </SafeAreaView>
      <View className="flex flex-row justify-center">
        <View className="mb-8">
          <Button
                buttonStyle={[
                  {
                    height: 50,
                    width: 300,
                    borderRadius: 0,
                    marginVertical: RPH(6),
                  },
                ]}
                title={'Book Now'}
                onPress={gotoSchedulingScreen}
                secondary
                secondaryTextColor="white"
              />
        </View>
      </View>
    </ScrollView>
  );
};
