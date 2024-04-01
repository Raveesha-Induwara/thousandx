import {Screen, useNav} from '../../navigation/RootNavigation';
import {ScrollView, View, Linking, Dimensions, Keyboard} from 'react-native';
import {Image, KeyboardAvoidingView, Text} from '../../components/rneui';
import React, {useEffect, useState} from 'react';
import {useTranslation} from 'react-i18next';
import AntDesign from 'react-native-vector-icons/AntDesign';
import {Button} from '@rneui/themed';
import {Header} from '../../components/HeaderNav';

import Icon from 'react-native-vector-icons/FontAwesome6';
import {Colors} from '../../utils/Colors';

//import Header from '../../components/header/HeaderJiyath';
import TaskerDetails from '../../data/TaskerDetails';
import axios from 'axios';

export const TaskerProfileScreen: Screen<'TaskerProfile'> = ({route}) => {
  const navigation = useNav(); // Navigation instance
  const {t} = useTranslation(); // Translation function
  const [loading, setLoading] = useState<boolean>(false);
  const taskerDetails = new TaskerDetails(); // Tasker details data

  const [serviceDetails, setServiceDetails] = useState({});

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

  const makeCall = () => {
    let phoneNumber = String(serviceDetails.phoneNumber);
    let formattedPhoneNumber = 'tel:${phoneNumber}';
    Linking.openURL(formattedPhoneNumber);
  };

  //api call
  useEffect(() => {
    axios
      .get('http://10.0.2.2:4000/dev/api/v1/ServiceDetails/1')
      .then(res => {
        console.log(res.data);
        setServiceDetails(res.data);
        // setLoading(false);
      })
      .catch(err => {
        console.log(err);
      });
    console.log(serviceDetails);
  }, []);

  return (
    <KeyboardAvoidingView>
      <ScrollView
        keyboardShouldPersistTaps={'handled'}
        className=" h-screen bg-white">
        <View
          className="my-5"
          style={{marginHorizontal: RPW(6), marginVertical: RPH(10)}}>
          <View className="mt-5">
            <Header title={t('Tasker Profile')} />
          </View>

          {/* <AntDesign name="left" /> */}
          <View
            className="flex flex-row justify-center space-x-5"
            style={{marginHorizontal: RPW(6)}}>
            <View className="border-black h-32 w-32  rounded-full">
              <Image
                className="h-32 w-32  rounded-full "
                source={require('../../assets/app-images/tasker.jpg')}
              />
            </View>

            {/* <Text className="font-extrabold">Tasker</Text> */}
            <View className="flex flex-col justify-center align-middle">
              <Text className="font-semibold">{serviceDetails.taskerName}</Text>
              <Text>{serviceDetails.serviceMainCategory}</Text>
              <View className="flex flex-row justify-start align-middle pt-3 gap-2">
                <Icon
                  name="location-dot"
                  className="gap-2"
                  color={Colors.PrimaryYellow}
                />
                <Text className="text-primaryBlue font-semibold">
                  {serviceDetails.location}
                </Text>
              </View>
            </View>
          </View>
          <View className="flex flex-col justify-center divide-y divide-black my-5">
            <View className="flex flex-row justify-center mt-10 pb-4">
              <View className="w-80 h-96 bg-SecondaryBlue rounded-2xl shadow-2xl">
                <View className="pl-5 pt-5">
                  <Text className="font-bold">
                    {serviceDetails.serviceSubCategory}
                  </Text>
                  <Text className="mt-4">{serviceDetails.jobDescription}</Text>
                  <Text className="font-bold mt-4 text-primaryBlue">
                    {serviceDetails.price}
                    <Text> Onwards</Text>
                  </Text>
                  <View
                    className="flex flex-row justify-center   p-8 gap-1"
                    style={{marginHorizontal: RPW(6)}}>
                    <Button
                      buttonStyle={[
                        {
                          height: 50,
                          width: 100,
                          marginRight: 50,
                          backgroundColor: Colors.SecondaryBlue,
                        },
                      ]}>
                      Chat
                    </Button>
                    <Button
                      buttonStyle={[
                        {
                          height: 50,
                          width: 100,
                          marginLeft: 10,
                          backgroundColor: Colors.PrimaryYellow,
                        },
                      ]}
                      onPress={makeCall}>
                      Call
                    </Button>
                  </View>
                </View>
              </View>
            </View>

            <View
              className="pt-4 pb-4 my-5 space-x-2"
              style={{marginHorizontal: RPW(6)}}>
              <View className="flex flex-row justify-center align-middle">
                <View className="flex flex-col justify-center">
                  <View>
                    <Text className="text-4xl mt-3 text-primaryYellow font-bold">
                      {serviceDetails.rating}
                    </Text>
                  </View>
                  <View>
                    <Text className="text-primaryBlue font-semibold">
                      Out of 5
                    </Text>
                  </View>
                </View>

                {/* Rating in stars */}
                <View className="flex flex-row justify-center">
                  <View className="flex flex-col justify-center align-middle ">
                    <View className="flex flex-row justify-end mb-1 space-x-1">
                      <AntDesign name="star" size={14} />
                      <AntDesign name="star" size={14} />
                      <AntDesign name="star" size={14} />
                      <AntDesign name="star" size={14} />
                      <AntDesign name="star" size={14} />
                    </View>
                    <View className="flex flex-row justify-end mb-1 space-x-1">
                      <AntDesign name="star" size={14} />
                      <AntDesign name="star" size={14} />
                      <AntDesign name="star" size={14} />
                      <AntDesign name="star" size={14} />
                    </View>
                    <View className="flex flex-row justify-end mb-1 space-x-1">
                      <AntDesign name="star" size={14} />
                      <AntDesign name="star" size={14} />
                      <AntDesign name="star" size={14} />
                    </View>
                    <View className="flex flex-row justify-end mb-1 space-x-1">
                      <AntDesign name="star" size={14} />
                      <AntDesign name="star" size={14} />
                    </View>
                    <View className="flex flex-row justify-end mb-1">
                      <AntDesign name="star" size={14} />
                    </View>
                  </View>
                </View>

                {/* Rating as a percentage in progress bar kinda line */}
                <View className="flex flex-col justify-center">
                  <View className="flex flex-row justify-end ">
                    <View className="flex flex-row">
                      <Text className="text-primaryBlue font-semibold">
                        {serviceDetails.completedJobCount}
                      </Text>
                      <Text> completed jobs</Text>
                    </View>
                  </View>
                </View>
              </View>
            </View>
            <View
              className="flex flex-row space-x-12 justify-center pt-5"
              style={{marginHorizontal: RPW(6)}}>
              <View className="flex flex-row justify-start">
                <Text className="font-semibold">Ratings & Reviews</Text>
              </View>
              <View className="flex flex-row justify-end">
                <Text>
                  {serviceDetails.reviewCount} <Text> Ratings</Text>
                </Text>
              </View>
            </View>
          </View>

          <View className="flex flex-row justify-center">
            <View className="mb-8 mt-10">
              <Button
                loading={loading}
                title={t('Book now')}
                buttonStyle={{
                  backgroundColor: Colors.SecondaryBlue,
                  marginHorizontal: RPW(8),
                  marginVertical: RPH(6)
                }}
                onPress={() => {
                  navigation.navigate('Scheduling');
                }}
              />
            </View>
          </View>

          {/* <Text className="text-red-600 font-extrabold">Kavya</Text> */}
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};
