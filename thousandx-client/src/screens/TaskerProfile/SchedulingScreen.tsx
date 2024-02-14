import {Screen, useNav} from '../../navigation/RootNavigation';
import {ScrollView, View} from 'react-native';
import {KeyboardAvoidingView, Text} from '../../components/rneui';
import React from 'react';
import {useTranslation} from 'react-i18next';
import Header from './HeaderNav';
import {Calendar, LocaleConfig} from 'react-native-calendars';
import {useState} from 'react';
import {Button} from '@rneui/themed';
import {Colors} from '../../utils/Colors';
// import taskDetails from './Data/taskDetails';
import taskDetails from './Data/taskDetails';
import TimeSlots from './Data/TimeSlots';

interface EventData {
  [date: string]: { customData: {} }; // Define the structure of event data
}

export const SchedulingScreen: Screen<'Scheduling'> = ({route}) => {
  const navigation = useNav();
  const {t} = useTranslation();
  const timeSlots = new TimeSlots();

  const getTimeSlotList = (date:string, data:any) => {
    let timeslots = data.filter((item:any) => item.date === date);
    return timeslots;
  }

  const [selected, setSelected] = useState('');
  const [slots, setSlots] = useState(timeSlots.timeSlotInfo[0]);
  // const details = new taskDetails();

  
  // const [date, setDate] = useState(
  //   {index: 0,
  //   timeSlots: slots[0]}

  // );
  // const comparisonDate = '2024-02-21';

  // const eventData =(selectedDate: string): EventData => {
  //   const customData = compareDates(selectedDate, comparisonDate) ? details.taskInfo[0]: "";
  //   // return {
  //   //   customData = compareDates(selectedDate, comparisonDate) ? details.taskInfo[0] : undefined;
  //   //   //[selectedDate]: { customData },
  //   //   // Add more dates and data as needed
  //   // };
  //   console.log(customData);
  //   return{
  //     [selectedDate]: { customData }
      
      
  //   }
    
    
  // };

  // const compareDates = (date1: string, date2: string): boolean => {
  //   return date1 === date2;
  // };

  // Function to handle day press
  // const handleDayPress = (day: any) => {
  //   setSelected(day.dateString);
  //   // You can access data for the selected date from eventData
  //   console.log('Data for selected date:', eventData(day.dateString));
  // };


  return (
    <KeyboardAvoidingView>
      <ScrollView
        keyboardShouldPersistTaps={'handled'}
        className="bg-white h-screen">
        <View className="pb-5 pt-0">
          <Header title={'Date & Time'} onPress={() => {}}></Header>
        </View>

        {/* Calender component */}
        <View>
          <Calendar
            onDayPress={day => {
                setSelected(day.dateString);
                setSlots(getTimeSlotList(day.dateString, timeSlots.timeSlotInfo));
                
                console.log(getTimeSlotList(day.dateString, timeSlots.timeSlotInfo));
                // const [slots, setSlots] = useState(getTimeSlotList(day.dateString, timeSlots));
                // {handleDayPress}
                // console.log(details.taskInfo)
            }}
            markedDates={{
                [selected]: {selected: true, disableTouchEvent: true, selectedColor: 'orange'}
              }}
              
          />
          
        </View>
       

        {/* Task Details */}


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
                      // onPress={()=>console.log(details.taskInfo)}
                      >
                    
                      Confirm Booking
                    </Button>

          </View>
        <View className="p-8 pb-0 pt-0 flex items-center bg-white h-full">
          {/* <Text>Sample Screen</Text> */}
          {/* <Text>{route.params.username}</Text> */}
          {/* <Text>{route.params.password}</Text> */}
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};
