import {BackHandler, View, Dimensions,
  ScrollView,
  StatusBar} from 'react-native';
import {Text, KeyboardAvoidingView, Image} from '../../components/rneui';
import React from 'react';
import {useFocusEffect} from '@react-navigation/native';
import {useTranslation} from 'react-i18next';
import {Calendar} from 'react-native-calendars';
import Icon from 'react-native-vector-icons/FontAwesome6';
import {useState} from 'react';
import {Colors} from '../../utils/Colors';
import ScheduledTaskDetails from '../../data/ScheduledTaskDetails';

export const CalenderScreen = () => {
  // Back handler function
  // Stop Going back from Home to Login
  const handlerBackPress = () => {
    BackHandler.exitApp();
    return true;
  };

  useFocusEffect(() => {
    BackHandler.addEventListener('hardwareBackPress', handlerBackPress);
    return () => {
      BackHandler.removeEventListener('hardwareBackPress', handlerBackPress);
    };
  });

  const {t} = useTranslation(); // Translation function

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
  // Create instance of ScheduledTaskDetails class
  const scheduledTasks = new ScheduledTaskDetails();

  const [selectedDate, setSelectedDate] = useState(''); //to handle the date selected from the calander
  const [selectedSchedules, setSelectedSchedules] = useState(
    scheduledTasks.scheduledTaskInfo[0].tasks,
  );//to handle the schedules for a given date

  const [error, setError] = useState(false);

  //function to handle the selection of schedules in case there is no schedules for a given date
  const updateSelectedSchedules = (date: string) => {
    try {
      setSelectedSchedules(
        getSelectedScheduleTasks(date, scheduledTasks.scheduledTaskInfo)[0]
          .tasks,
      );
      setError(false);
    } catch (error) {
      console.log(error);
      setError(true);
    }
  };

  //function to get the schedules for a given date
  const getSelectedScheduleTasks = (date: string, data: any) => {
    let schedules = data.filter((item: any) => item.date === date);
    console.log('schedules', schedules);
    return schedules;
  };

  return (
    <KeyboardAvoidingView>
      <StatusBar
        backgroundColor={Colors.PrimaryWhite}
        barStyle={'dark-content'}
      />
      <ScrollView
        keyboardShouldPersistTaps={'handled'}
        className="h-screen bg-white ">
        <View className="flex-1 pb-10 my-5" style={{marginHorizontal: RPW(6)}}>
          
          {/* Calendar component */}
          <View>
            <Calendar
              onDayPress={day => {
                setSelectedDate(day.dateString);

                updateSelectedSchedules(day.dateString);
              }}
              markedDates={{
                [selectedDate]: {
                  selected: true,
                  disableTouchEvent: true,
                  selectedColor: 'orange',
                },
              }}
            />

            {/* render necessary component for a given date */}
            <View className="my-5 mt-10 ">

              {/* component to render when there is no schedules for a given date */}
              {error === true ? (
                <View>
                  <Text>{t('No schedules available!')}</Text>
                </View>
              ) : (
                <View className="mt-3">
                  {/* render the schedules for a given date */}
                  <ScrollView>
                    {selectedSchedules.map((item: any) => (
                      <View className="p-5 mb-5 border border-black">
                        <View className="flex flex-row space-x-2">
                          <Image
                            className="w-6 h-6 rounded-full "
                            source={item.profilePicture}
                          />
                          <Text className="text-sm ">{item.clientName}</Text>
                        </View>
                        <Text className="pt-2 text-base font-semibold text-primaryGrey">
                          {item.service}
                        </Text>
                        <View className="flex flex-row pt-2 space-x-3">
                          <View className="flex flex-row space-x-2">
                            <Icon name="location-dot" size={15} />
                            <Text className="text-xs text-primaryGrey">
                              {item.location}
                            </Text>
                          </View>
                          <View className="flex flex-row space-x-2">
                            <Icon name="star" size={15}></Icon>
                            <Text className="text-xs text-primaryGrey">
                              {item.price}
                            </Text>
                          </View>
                        </View>
                      </View>
                    ))}
                  </ScrollView>
                </View>
              )}
            </View>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};