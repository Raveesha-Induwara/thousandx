import {Screen, useNav} from '../../navigation/RootNavigation';
import {ScrollView, View} from 'react-native';
import {Image, KeyboardAvoidingView, Text} from '../../components/rneui';
import React, { useEffect, useState } from 'react';
import {useTranslation} from 'react-i18next';
import {Button} from '@rneui/themed';

import Icon from 'react-native-vector-icons/FontAwesome6';
import {Colors} from '../../utils/Colors';

import Header from '../../components/header/HeaderNav';
import TaskerDetails from './Data/TaskerDetails';
import axios from 'axios';

// Define the TaskerProfileScreen component
export const TaskerProfileScreen: Screen<'TaskerProfile'> = ({route}) => {
  const navigation = useNav(); // Navigation instance
  const {t} = useTranslation(); // Translation function
  const taskerDetails = new TaskerDetails(); // Tasker details data

  const [serviceDetails, setServiceDetails] = useState("");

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
        className="h-screen bg-white">
        <View className="pb-5 pt-0">
          {/* Header */}
          <Header
            title={'Tasker Profile'}
            onPress={() => {
              // Navigating back
              navigation.goBack();
            }}
          />
        </View>

        <View>
          {/* Tasker profile information */}
          <View className="flex flex-row justify-center gap-12">
            {/* Tasker profile image */}
            <View className="border-black h-32 w-32 rounded-full">
              <Image
                className="h-32 w-32 rounded-full"
                source={require('../TaskerProfile/ImageComponent/tasker.jpg')}
              />
            </View>

            {/* Tasker details */}
            <View className="flex flex-col justify-center align-middle">
              <Text className="font-semibold">
                {taskerDetails.taskerInfo[0].name}
              </Text>
              <Text>{taskerDetails.taskerInfo[0].task}</Text>
              <View className="flex flex-row justify-start align-middle pt-3 gap-2">
                <Icon
                  name="location-dot"
                  className="gap-2"
                  color={Colors.PrimaryYellow}
                />
                <Text className="text-primaryBlue font-semibold">
                  {taskerDetails.taskerInfo[0].location}
                </Text>
              </View>
            </View>
          </View>

          {/* Tasker task details */}
          <View className="flex flex-col justify-center divide-y divide-black p-4">
            <View className="flex flex-row justify-center mt-10 pb-4">
              {/* Task details */}
              <View className="w-80 h-96 bg-SecondaryBlue rounded-2xl shadow-2xl">
                <View className="pl-5 pt-5">
                  <Text className="font-bold">
                    {taskerDetails.taskerInfo[0].taskTitle}
                  </Text>
                  <Text className="mt-4">
                    {taskerDetails.taskerInfo[0].taskDescription}
                  </Text>
                  <Text className="font-bold mt-4 text-primaryBlue">
                    {taskerDetails.taskerInfo[0].price}
                    <Text>Onwards</Text>
                  </Text>
                  {/* Buttons for chat and call */}
                  <View className="flex flex-row justify-center p-8 gap-1">
                    <Button
                      buttonStyle={[
                        {
                          height: 50,
                          width: 100,
                          marginRight: 50,
                          backgroundColor: Colors.PrimaryBlue,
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
                      ]}>
                      Call
                    </Button>
                  </View>
                </View>
              </View>
            </View>

            {/* Tasker ratings */}
            <View className="flex flex-row justify-center space-x-8">
              {/* Rating in number */}
              <View className="flex flex-col justify-center">
                <View>
                  <Text className="text-4xl mt-3 text-primaryYellow font-bold">
                    {taskerDetails.taskerInfo[0].rating}
                  </Text>
                </View>
                <View>
                  <Text className="text-primaryBlue font-semibold">
                    Out of 5
                  </Text>
                </View>
              </View>

              {/* Rating in stars */}
              <View className="flex flex-col mt-3 mb-3">
                <View className="flex flex-row justify-end ">
                  <Icon
                    name="star"
                    size={15}
                    color={Colors.PrimaryBlack}></Icon>
                  <Icon
                    name="star"
                    size={15}
                    color={Colors.PrimaryBlack}></Icon>
                  <Icon
                    name="star"
                    size={15}
                    color={Colors.PrimaryBlack}></Icon>
                  <Icon
                    name="star"
                    size={15}
                    color={Colors.PrimaryBlack}></Icon>
                  <Icon
                    name="star"
                    size={15}
                    color={Colors.PrimaryBlack}></Icon>
                </View>
                <View className="flex flex-row justify-end">
                  <Icon
                    name="star"
                    size={15}
                    color={Colors.PrimaryBlack}></Icon>
                  <Icon
                    name="star"
                    size={15}
                    color={Colors.PrimaryBlack}></Icon>
                  <Icon
                    name="star"
                    size={15}
                    color={Colors.PrimaryBlack}></Icon>
                  <Icon
                    name="star"
                    size={15}
                    color={Colors.PrimaryBlack}></Icon>
                </View>
                <View className="flex flex-row justify-end">
                  <Icon
                    name="star"
                    size={15}
                    color={Colors.PrimaryBlack}></Icon>
                  <Icon
                    name="star"
                    size={15}
                    color={Colors.PrimaryBlack}></Icon>
                  <Icon
                    name="star"
                    size={15}
                    color={Colors.PrimaryBlack}></Icon>
                </View>
                <View className="flex flex-row justify-end ">
                  <Icon
                    name="star"
                    size={15}
                    color={Colors.PrimaryBlack}></Icon>
                  <Icon
                    name="star"
                    size={15}
                    color={Colors.PrimaryBlack}></Icon>
                </View>
                <View className="flex flex-row justify-end ">
                  <Icon
                    name="star"
                    size={15}
                    color={Colors.PrimaryBlack}></Icon>
                </View>
              </View>

              {/* Rating as a percentage in progress bar kinda line */}
              <View className="flex flex-col justify-center">
                <View></View>
                <View className="flex flex-row justify-end ">
                  <View className="flex flex-row">
                    <Text className="text-primaryBlue font-semibold">
                      {taskerDetails.taskerInfo[0].completedJobCount}
                    </Text>
                    <Text> completed jobs</Text>
                  </View>
                </View>
              </View>
            </View>
            <View className="flex flex-row space-x-12 justify-center pt-5">
              <View className="flex flex-row justify-start">
                <Text className="font-semibold">Ratings & Reviews</Text>
              </View>
              <View className="flex flex-row justify-end">
                <Text>
                  {taskerDetails.taskerInfo[0].reviewCount}{' '}
                  <Text> Ratings</Text>
                </Text>
              </View>
            </View>
          </View>

          <View className="flex flex-row justify-center">
            <View className="pt-32 pb-20 pl-12">
              <Button
                buttonStyle={[
                  {
                    height: 50,
                    width: 300,
                    marginRight: 50,
                    backgroundColor: Colors.PrimaryBlue,
                  },
                ]}
                onPress={() => {
                  navigation.navigate('Scheduling');
                }}>
                BOOKING
              </Button>
            </View>
          </View>

          {/* <Text className="text-red-600 font-extrabold">Kavya</Text> */}
        </View>

        <View className="p-8 pb-0 pt-0 flex items-center h-full bg-yellow-300">
          {/* <Text>Tasker Profile Screen</Text>
          <Text className="bg-black text-white">Kavya</Text> */}

          {/* <Text>{route.params.username}</Text> */}
          {/* <Text>{route.params.password}</Text> */}
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};
