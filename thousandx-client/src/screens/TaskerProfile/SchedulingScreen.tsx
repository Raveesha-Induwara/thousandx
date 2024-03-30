import {Screen, useNav} from '../../navigation/RootNavigation';
import {FlatList, ScrollView, View} from 'react-native';
import {KeyboardAvoidingView, Text} from '../../components/rneui';
import React from 'react';
import {useTranslation} from 'react-i18next';
import Header from '../../components/header/HeaderJiyath';
import {Calendar, LocaleConfig} from 'react-native-calendars';
import {useState} from 'react';
import {Button} from '@rneui/themed';
import {Colors} from '../../utils/Colors';
// import taskDetails from './Data/taskDetails';
import taskDetails from './Data/taskDetails';
import TimeSlots from './Data/TimeSlots';

export const SchedulingScreen: Screen<'Scheduling'> = ({route}) => {
  const navigation = useNav();
  const {t} = useTranslation();
  const timeSlots = new TimeSlots();
  let slotData: string[];
  const [selected, setSelected] = useState('');
  const [slots, setSlots] = useState(timeSlots.timeSlotInfo[0].slotsp);

  const getTimeSlotList = (date: string, data: any) => {
    let timeslots = data.filter((item: any) => item.date === date);
    return timeslots;
  };

  const handleDatePress = (day: any) => {
    const date = day.dateString;
    setSelected(date);
    setSlots(getTimeSlotList(day.dateString, timeSlots.timeSlotInfo)[0].slotsp)
    //const slots = getTimeSlotList(day.dateString, timeSlots.timeSlotInfo);
    // setSlotData(slots);

    // Call another function with the selected date
    // anotherFunction(date);

    const resultSlots = getTimeSlotList(day.dateString, timeSlots.timeSlotInfo);
    //console.log(getTimeSlotList(day.dateString, timeSlots.timeSlotInfo));

    slotData = resultSlots[0].slotsp;
    console.log(slotData);
    console.log("slots", slots)
    // return (
    //   <View>
    //     {selected &&
    //     <Text>Jayakody</Text>}
    //     <FlatList
    //       data={slotData}
    //       renderItem={({item}) => (
    //         <Text className="text-black">{item.name}</Text>
    //       )}
    //     />
    //   </View>
    // );
  };

  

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

              const resultSlots = getTimeSlotList(
                day.dateString,
                timeSlots.timeSlotInfo,
              );
              //console.log(getTimeSlotList(day.dateString, timeSlots.timeSlotInfo));
              // if (resultSlots[0].slotsp == undefined) {
              //   //resultSlots[0].slotsp=["No slots"]
              // } else {
              //   console.log(resultSlots[0].slotsp);
              //   console.log('slots', slots);
              // }
              slotData = resultSlots[0].slotsp;

              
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
          <View>
        {selected &&
        <Text></Text>}
        {/* <FlatList
          data={slotData}
          renderItem={({item}) => (
            <Text className="text-black">{item.name}</Text>
          )}
        /> */}
      </View>

      <View>
        {slots &&
        // <Text>{selected}</Text>
        <FlatList
          data={slots}
          
          renderItem={({item}) => (
            <Button
            buttonStyle={[
              {
                height: 50,
                width: 70,
                marginRight: 50,
                backgroundColor: Colors.PrimaryBlue,
              },
            ]}
            // onPress={()=>console.log(details.taskInfo)}
          >
            {item.name}
          </Button>
            // <Text className="text-black">{item.name}</Text>
          )}
        />
      }
        
      </View>
          {/* <Text>Kavya</Text> */}
        </View>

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
