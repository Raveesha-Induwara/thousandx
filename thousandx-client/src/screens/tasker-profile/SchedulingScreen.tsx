import {Screen, useNav} from '../../navigation/RootNavigation';
import {
  Dimensions,
  FlatList,
  Keyboard,
  ScrollView,
  StatusBar,
  TextInput,
  View,
  KeyboardAvoidingView,
} from 'react-native';
import {Text, Button} from '../../components/rneui';
import React from 'react';
import {useTranslation} from 'react-i18next';
import {Calendar} from 'react-native-calendars';
import {useState} from 'react';
import {Colors} from '../../utils/Colors';
import TimeSlots from '../../data/TimeSlots';

// Get screen dimension
const screenWidth = Dimensions.get('window').width;
// RPW is a function to set responsive width
const RPW = (percentage: number) => {
  return (percentage / 100) * screenWidth;
};

// Define the SchedulingScreen component
export const SchedulingScreen: Screen<'Scheduling'> = ({route}) => {
  var today = new Date();
  const todayDate = today.toISOString().split('T')[0];
  const navigation = useNav();
  const {t} = useTranslation();
  const [loading, setLoading] = useState<boolean>(false);
  const [selectDate, setSelectDate] = useState<string>(todayDate);
  //const [selectTimeSlot, setSelectTimeSlot] = useState<string>('');
  const [slots, setSlots] = useState([]);
  const [text, onChangeText] = useState<string>('');
  const [error, setError] = useState<boolean>(false);

  // Get time slot list for a given date
  const getTimeSlotList = () => {
    TimeSlots.forEach((element: any) => {
      element.date === selectDate ? setSlots(element.slotsp) : setSlots([]);
    });
    //console.log('==========', slots);
  };

  // Confirm button handler method
  const submit = () => {
    return text === ''
      ? setError(true)
      : (setLoading(true),
        Keyboard.dismiss(),
        navigation.navigate('SelectAddress', {
          taskerID: route.params.taskerID,
          date: selectDate,
          time: '3.30',
          description: text,
        }),
        setLoading(false));
  };

  // Time slots render method
  const renderTimeSlots = ({item}: any) => {
    return slots.length === 0 ? (
      <Text className="text-base text-primaryGrey">
        {t('No Time slots available!')}
      </Text>
    ) : (
      <View className="mr-3">
        <Button default title={item.name} />
      </View>
    );
  };

  return (
    <KeyboardAvoidingView className="flex-1 bg-primaryWhite">
      <StatusBar
        backgroundColor={Colors.PrimaryWhite}
        barStyle={'dark-content'}
      />
      <ScrollView showsVerticalScrollIndicator={false}>
        <View className="my-5 pb-10" style={{marginHorizontal: RPW(6)}}>
          {/* Calendar component */}
          <View>
            <Calendar
              onDayPress={day => {
                //console.log('calander day', day);
                setSelectDate(day.dateString);
                getTimeSlotList();
              }}
              markedDates={{
                [selectDate]: {
                  selected: true,
                  disableTouchEvent: true,
                  selectedColor: 'orange',
                },
              }}
            />

            {/* Time Slots */}
            <View className="ml-5 my-5 ">
              <Text className="text-base font-medium text-primaryBlack">
                {t('Available time slots')}
              </Text>

              {/* Render time slots */}
              <View className="mt-5">
                <FlatList
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  data={slots}
                  renderItem={renderTimeSlots}
                />
              </View>
            </View>

            {/* Task description input */}
            <View className="mx-5 mt-5">
              <Text className="text-base font-medium text-primaryBlack">
                {t('Task Description')}
              </Text>
              <TextInput
                className="mt-3 p-2 text-base text-primaryBlack border rounded-md"
                inputMode="text"
                placeholder={t('Enter your job details')}
                numberOfLines={8}
                multiline={true}
                maxLength={200}
                value={text}
                onChangeText={onChangeText}
                onChange={() => setError(false)}
              />
            </View>

            {/* Display error message */}
            {error ? (
              <View>
                <Text className="mx-5 mt-2 text-red-500">
                  {t('Task description is required')}
                </Text>
              </View>
            ) : null}
          </View>
        </View>
      </ScrollView>

      {/* Confirm booking button */}
      <View className="mb-5" style={{marginHorizontal: RPW(8)}}>
        <Button
          title={t('Confirm Booking')}
          loading={loading}
          secondary
          onPress={submit}
        />
      </View>
    </KeyboardAvoidingView>
  );
};
