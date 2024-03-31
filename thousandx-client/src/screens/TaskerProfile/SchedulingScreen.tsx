import {Screen, useNav} from '../../navigation/RootNavigation';
import {Dimensions, FlatList, ScrollView, TextInput, View} from 'react-native';
import {KeyboardAvoidingView, Text} from '../../components/rneui';
import React from 'react';
import {useTranslation} from 'react-i18next';
import Header from '../../components/header/HeaderJiyath';
import {Calendar, LocaleConfig} from 'react-native-calendars';
import {useState} from 'react';
import {Button} from '@rneui/themed';
import {Colors} from '../../utils/Colors';
import TimeSlots from '../TaskerProfile/Data/TimeSlots';

// Define the SchedulingScreen component
export const SchedulingScreen: Screen<'Scheduling'> = ({route}) => {
  const navigation = useNav(); // Navigation instance
  const {t} = useTranslation(); // Translation function

  // Get screen dimension
  const screenWidth = Dimensions.get('window').width;

  // RPH and RPW are functions to set responsive width and height
  const RPW = (percentage: number) => {
    return (percentage / 100) * screenWidth;
  };

  // Function to navigate to BookingInitiation screen
  const gotoBookingScreen = () => {
    navigation.navigate('BookingInitiation');
  };

  // Create instance of TimeSlots class
  const timeSlots = new TimeSlots();

  // Define state variables
  const [selected, setSelected] = useState(''); // State for selected date
  const [slots, setSlots] = useState(timeSlots.timeSlotInfo[0].slotsp); // State for time slots

  // Function to get time slot list for a given date
  const getTimeSlotList = (date: string, data: any) => {
    let timeslots = data.filter((item: any) => item.date === date);
    return timeslots;
  };

  // Event handler for date press in calendar
  const handleDatePress = (day: any) => {
    const date = day.dateString;
    setSelected(date);
    setSlots(getTimeSlotList(day.dateString, timeSlots.timeSlotInfo)[0].slotsp);

    const resultSlots = getTimeSlotList(day.dateString, timeSlots.timeSlotInfo);
    console.log(resultSlots[0].slotsp); // Log time slots for debugging
  };

  return (
    <KeyboardAvoidingView>
      <ScrollView
        keyboardShouldPersistTaps={'handled'}
        className="bg-white h-screen">
        <View style={{marginHorizontal: RPW(6)}}>
          <View className="pb-5 pt-0">
            {/* Header */}
            <Header
              title={'Date & Time'}
              onPress={() => {
                // Navigating back
                navigation.goBack();
              }}></Header>
          </View>

          {/* Calendar component */}
          <View>
            <Calendar
              onDayPress={day => {
                setSelected(day.dateString);
                setSlots(
                  getTimeSlotList(day.dateString, timeSlots.timeSlotInfo),
                );

                const resultSlots = getTimeSlotList(
                  day.dateString,
                  timeSlots.timeSlotInfo,
                );

                handleDatePress(day);
              }}
              markedDates={{
                [selected]: {
                  selected: true,
                  disableTouchEvent: true,
                  selectedColor: 'orange',
                },
              }}
            />
            <View>{selected && <Text></Text>}</View>

            <View className="ml-5 my-5">
              <View>
                <Text>Available time slots</Text>
              </View>

              <View className="mt-3">
                {/* Render time slots */}
                {slots && (
                  <FlatList
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    data={slots}
                    renderItem={({item}) => (
                      <Button
                        buttonStyle={[
                          {
                            height: 50,
                            width: 70,
                            marginRight: 20,
                            backgroundColor: Colors.PrimaryGrey,
                          },
                        ]}>
                        {item.name}
                      </Button>
                    )}
                  />
                )}
              </View>
            </View>

            {/* Task description input */}
            <ScrollView className="my-5 ml-5 mr-5">
              <Text>Task Description</Text>
              <TextInput
                className="border rounded-lg mt-3"
                numberOfLines={10}
              />
            </ScrollView>
          </View>

          {/* Confirm booking button */}
          <View className=" flex flex-row justify-center pt-32 pb-20 pl-12">
            <Button
              buttonStyle={[
                {
                  height: 50,
                  width: 300,
                  marginRight: 50,
                  backgroundColor: Colors.PrimaryBlue,
                },
              ]}
              onPress={gotoBookingScreen}>
              Confirm Booking
            </Button>
          </View>
          <View className="p-8 pb-0 pt-0 flex items-center bg-white h-full">
            {/* Placeholder for additional content */}
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};
