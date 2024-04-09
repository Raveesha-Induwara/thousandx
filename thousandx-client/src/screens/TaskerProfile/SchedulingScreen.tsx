import {Screen, useNav} from '../../navigation/RootNavigation';
import {Dimensions, FlatList, ScrollView, StatusBar, TextInput, View} from 'react-native';
import {KeyboardAvoidingView, Text, Button} from '../../components/rneui';
import React from 'react';
import {useTranslation} from 'react-i18next';
import {Header} from '../../components/HeaderNav';
import {Calendar, LocaleConfig} from 'react-native-calendars';
import {useState} from 'react';
import {Colors} from '../../utils/Colors';
import TimeSlots from '../../data/TimeSlots';

// Define the SchedulingScreen component
export const SchedulingScreen: Screen<'Scheduling'> = ({route}) => {
  const navigation = useNav(); // Navigation instance
  const {t} = useTranslation(); // Translation function
  const [loading, setLoading] = useState<boolean>(false);
  const [buttonColor, setButtonColor] = useState(Colors.PrimaryGrey);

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

  // Function to navigate to BookingInitiation screen
  const gotoBookingScreen = () => {
    navigation.navigate('BookingInitiation');
  };

  // Create instance of TimeSlots class
  const timeSlots = new TimeSlots();

  // Define state variables
  const [selected, setSelected] = useState(''); // State for selected date
  const [slots, setSlots] = useState(timeSlots.timeSlotInfo[0].slotsp); // State for time slots
  const [error, setError] = useState(false);

  // Function to get time slot list for a given date
  const getTimeSlotList = (date: string, data: any) => {
    let timeslots = data.filter((item: any) => item.date === date);

    return timeslots;
  };

  // Event handler for date press in calendar
  const handleDatePress = (day: any) => {
    const date = day.dateString;
    setSelected(date);
    try {
      setSlots(
        getTimeSlotList(day.dateString, timeSlots.timeSlotInfo)[0].slotsp,
      );
    } catch (error) {
      console.log('no timeslot found');
      setError(true);
    }

    setError(false);

    const resultSlots = getTimeSlotList(day.dateString, timeSlots.timeSlotInfo);

    //console.log('no timeslot found')

    //console.log(resultSlots[0].slotsp); // Log time slots for debugging
  };

  return (
    <KeyboardAvoidingView>
      <StatusBar
        backgroundColor={Colors.PrimaryWhite}
        barStyle={'dark-content'}
      />
      <ScrollView
        keyboardShouldPersistTaps={'handled'}
        className=" bg-white h-screen">
        <View className="my-5 pb-10 flex-1" style={{marginHorizontal: RPW(6)}}>
          {/* <View className="mt-5">
        <Header title={t('Date & Time')} />
      </View> */}

          {/* Calendar component */}
          <View>
            <Calendar
              onDayPress={day => {
                setSelected(day.dateString);
                setSlots(
                  getTimeSlotList(day.dateString, timeSlots.timeSlotInfo),
                );
                console.log('calander day', day);
                console.log(
                  'day that has time slots',
                  timeSlots.timeSlotInfo[0].date,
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

            <View className="ml-5 my-5 mt-10">
              <View>
                <Text>Available time slots</Text>
              </View>

              {error === true ? (
                <View>
                  <Text>No slots available!</Text>
                </View>
              ) : (
                <View className="mt-3">
                  {/* Render time slots */}
                  {slots && (
                    <FlatList
                      horizontal
                      showsHorizontalScrollIndicator={false}
                      data={slots}
                      renderItem={({item}) => (
                        <Button
                          //onPress={}
                          buttonStyle={[
                            {
                              height: 50,
                              width: 70,
                              marginRight: 20,
                              backgroundColor: Colors.PrimaryGrey,
                              borderRadius: 0,
                            },
                          ]}>
                          {item.name}
                        </Button>
                      )}
                    />
                  )}
                </View>
              )}
            </View>

            {/* Task description input */}
            <ScrollView className="my-5 ml-5 mr-5 mt-10">
              <Text>Task Description</Text>
              <TextInput className="border mt-3" numberOfLines={10} />
            </ScrollView>
          </View>

          {/* Confirm booking button */}
          <View className="flex flex-row justify-center">
            <View className="mb-8 mt-10">
              {/* <Button
          loading={loading}
          title={t('Confirm Booking')}
          buttonStyle={{
            width:RPW(75),
            backgroundColor: Colors.SecondaryBlue,
            marginHorizontal: RPW(8),
            marginVertical: RPH(6),
            borderRadius: 0
          }}
          onPress={() => {
            navigation.navigate('BookingInitiation')
          }}
        /> */}

              <Button
                buttonStyle={[
                  {
                    height: 50,
                    width: 300,
                    borderRadius: 0,
                    marginVertical: RPH(6),
                  },
                ]}
                title={'Confirm Booking'}
                onPress={gotoBookingScreen}
                secondary
                secondaryTextColor="white"
              />
            </View>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};
