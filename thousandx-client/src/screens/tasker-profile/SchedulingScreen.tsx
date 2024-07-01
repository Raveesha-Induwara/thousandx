import {Screen, useNav} from '../../navigation/RootNavigation';
import {
  Dimensions,
  ScrollView,
  StatusBar,
  View,
  KeyboardAvoidingView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import {Text, Button, Input} from '../../components/rneui';
import React, {useCallback} from 'react';
import {useTranslation} from 'react-i18next';
import {Calendar} from 'react-native-calendars';
import {useState} from 'react';
import {Colors} from '../../utils/Colors';
import Icon from 'react-native-vector-icons/FontAwesome6';
import {useUser, useConnection} from '@sezenta/react-native-connection';
import {useFocusEffect} from '@react-navigation/native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {errorMonitor} from 'events';

// Get screen dimension
const screenWidth = Dimensions.get('window').width;
// RPW is a function to set responsive width
const RPW = (percentage: number) => {
  return (percentage / 100) * screenWidth;
};
// Define the SchedulingScreen component
export const SchedulingScreen: Screen<'Scheduling'> = ({route}) => {
  const {
    taskerID,
    date: givenDate,
    time,
    description: givenDescription,
    address: initialAddress,
    paymentMethod: selectedPaymentMethod,
  } = route.params;
  const user = useUser();
  const connection = useConnection();
  var today = new Date();
  //const todayDate = today.toISOString().split('T')[0];
  const navigation = useNav();
  const {t} = useTranslation();
  const [loading, setLoading] = useState<boolean>(false);
  const [description, onChangeDescription] = useState<string>('');
  const [descriptionErrorMsg, setDescriptionErrorMsg] = useState<string>('');
  const [timeValue, onChangeTimeValue] = useState<string>('');
  const [dateErrorMsg, setDateErrorMsg] = useState<string>('');
  const [error, setError] = useState<boolean>(false); // to handle empty text error
  const [paymentError, setPaymentError] = useState<boolean>(false); // to handle payment being undefined
  // const [addressError, setAddressError] = useState<boolean>(false);
  const [dateError, setDateError] = useState<boolean>(false);
  const [clientAddress, setClientAddress] = useState<string | undefined>(
    initialAddress,
  );
  const [method, setMethod] = useState<string | undefined>(
    selectedPaymentMethod,
  );
  const [selectedDate, setSelectedDate] = useState(''); //to handle the date selected from the calander
  const [allTasks, setAllTasks] = useState<Array<any>>([]);

  //manage keeping the values of address and payment when re rendering
  useFocusEffect(
    useCallback(() => {
      if (initialAddress) {
        // setAddressError(false);
        setClientAddress(initialAddress);
      }

      if (selectedPaymentMethod) {
        setPaymentError(false);
        setMethod(selectedPaymentMethod);
      }

      if (givenDate) {
        setDateError(false);
        setSelectedDate(givenDate);
      }
      const fetchData = async () => {
        const res2 = await connection.get(
          `bookings/ongoing/tasker/accepted/${user._id}`,
        );
        setAllTasks(res2.data);
      };
    }, [initialAddress, selectedPaymentMethod, givenDate]),
  );
  const submit = useCallback(async () => {
    {
      if (selectedDate === '') {
        //setDateError(true);
        setDateErrorMsg('Date is required');
      } //else setDateError(false);
      if (description === '') {
        //setError(true);
        setDescriptionErrorMsg('Description is required');
      } //else setError(false);
      method === undefined ? setPaymentError(true) : setPaymentError(false);
      // clientAddress === undefined
      //   ? setAddressError(true)
      //   : setAddressError(false);
    }
    try {
      if (selectedDate && description && method) {
        setLoading(true);
        const res = await connection.post('bookings/new', {
          clientID: user._id,
          taskerID: taskerID,
          jobDescription: description,
          scheduledDate: selectedDate,
          timeSlot: timeValue,
          clientAddress: clientAddress,
          paymentMethod: method,
        });
        sendNotification();
        navigation.navigate('CompletedOrder', {
          orderID: res.data.bookingID,
        });
      }
    } catch (e) {
      Alert.alert('Booking not successfull, try again');
    } finally {
      setLoading(false);
    }
  }, [
    clientAddress,
    connection,
    selectedDate,
    description,
    navigation,
    method,
    taskerID,
    time,
    user._id,
  ]);

  let dates: any = {};

  allTasks.forEach(
    item =>
      (dates[item.scheduledDate] = {
        customStyles: {
          container: {backgroundColor: Colors.SecondaryBlue, elevation: 2},
          text: {color: 'white'},
        },
      }),
  );

  const sendNotification = async () => {
    const res3 = await connection.get(
      `notification/fcm-token/${taskerID}`,
    );
    const token = res3.data[0].tokens[0].fcmToken
    console.log('User fcm token', res3.data[0].tokens[0].fcmToken);
    const token2 = await connection.get(`notification/fcm-token/${taskerID}`);
    // const token =
    //   'f-8Y0dRSTjOgIRTerb_3E0:APA91bH3g1xgchJjTy3-MjY1jyozp-Fe8RkRItGrQJxENw7jn35ONb_n6MIfkFNKUlxUaKrL1PRKUvPxWZNWTEE8bB8L2JrLtXBHF0_znzpAJYPkyU-QWEPZ3lcu3KgjBtu63kbhx4EJ';
    const message =
      'Booking Received: ' +
      user.firstName +
      ' ' +
      user.lastName +
      ' has made a reservation.';
    try {
      const res1 = await connection.post('notification/send/', {
        token,
        message,
      });
      const res2 = await connection.post(
        'notification/notification-tasker/',
        JSON.stringify({taskerID: taskerID, notification: message}),
      );
      console.log('Successfully posted ');
      console.log('Notification sent', res1);
      console.log('Notification sent to tasker', res2);
    } catch (e) {
      console.log('Error ', e);
    }
  };

  return (
    <KeyboardAvoidingView className="flex-1 bg-primaryWhite">
      <StatusBar
        backgroundColor={Colors.PrimaryWhite}
        barStyle={'dark-content'}
      />
      <ScrollView showsVerticalScrollIndicator={false}>
        <View className="pb-5 my-5" style={{marginHorizontal: RPW(6)}}>
          <View className="mx-3">
            {/* Calendar component */}
            <Calendar
              onDayPress={(day: any) => {
                setSelectedDate(day.dateString);
                //setDateError(false);
              }}
              // markedDates={{
              //   [selectedDate]: {
              //     selected: true,
              //     disableTouchEvent: true,
              //     selectedColor: 'orange',
              //   },
              // }}
              markingType="custom"
              markedDates={dates}
            />

            {/* Select Date */}
            <View className="flex flex-row mt-10 space-x-2 ">
              <View className="items-center mt-1 basis-1/12">
                <Icon name="calendar-days" size={18} />
              </View>

              <View className=" basis-10/12">
                <View className="flex-row ">
                  <Text className="text-base font-medium text-primaryBlack">
                    {t('Date')}
                  </Text>
                </View>
                <View className="">
                  <Input
                    placeholder="Select Date"
                    disabled={true}
                    value={selectedDate}
                    errorMessage={dateErrorMsg}
                  />
                </View>
              </View>
            </View>

            {/* Time Input */}
            <View>
              <View className="flex flex-row mt-10 space-x-2">
                <View className="mt-1 basis-1/12">
                  <Icon name="clock" size={18} />
                </View>
                <View className="font-medium basis-10/12 text-primaryBlack">
                  <Text className="text-base font-medium text-primaryBlack">
                    {t('Time')}
                  </Text>
                  <Input
                    placeholder="Enter time"
                    value={timeValue}
                    onChangeText={onChangeTimeValue}
                  />
                </View>
              </View>
            </View>

            {/* Task description input */}
            <View className="flex flex-row mt-10 space-x-2">
              <View className="basis-1/12">
                <Ionicons name="document-text" size={18} />
              </View>
              <View className="basis-10/12">
                <Text className="text-base font-medium text-primaryBlack">
                  {t('Task Description')}
                </Text>
                <Input
                  placeholder="Enter your job details"
                  value={description}
                  onChangeText={onChangeDescription}
                  onKeyPress={() => setDescriptionErrorMsg('')}
                  multiline={true}
                  errorMessage={descriptionErrorMsg}
                />
              </View>
            </View>
            {/* <View> */}
            {/* Display error message */}
            {/* {error ? (
                <View>
                  <Text className="mt-2 text-red-500 ">
                    {t('Task description is required')}
                  </Text>
                </View>
              ) : null} */}
            {/* </View> */}

            {/* Payment method */}

            <View className="flex flex-row justify-between mt-10 ">
              <View className="flex flex-row space-x-2">
                <View className="pt-1 basis-1/12">
                  <Icon name="money-bill" size={18} />
                </View>
                <View className="basis-9/12">
                  <Text className="text-base font-medium text-primaryBlack">
                    {t('Payment Method')}
                  </Text>
                  {paymentError ? (
                    <Text className="text-red-600 text-[14px]">
                      {t('Payment method is required')}
                    </Text>
                  ) : (
                    <Text className="text-primaryGrey">{method}</Text>
                  )}
                </View>
                <View className=" basis-2/12">
                  <TouchableOpacity
                    onPress={() => {
                      try {
                        navigation.navigate('PaymentMethod', {
                          taskerID: taskerID,
                          date: selectedDate,
                          time: '',
                          description: description,
                        });
                      } catch (error) {
                        console.log(error);
                      }
                    }}>
                    <Icon name="plus" size={25} />
                  </TouchableOpacity>
                </View>
              </View>
            </View>

            {/* Address */}
            <View className="flex flex-row justify-between mt-10 ">
              <View className="flex flex-row space-x-2">
                <View className="pt-1 basis-1/12">
                  <Icon name="location-dot" size={18} />
                </View>

                <View className="basis-9/12">
                  <Text className="text-base font-medium text-primaryBlack">
                    {t('Address')}
                  </Text>
                  {/* {addressError ? (
                    <Text className="text-red-500">
                      {t('Address is required')}
                    </Text>
                  ) : (
                    <Text className="text-primaryGrey ">{clientAddress}</Text>
                  )} */}
                  <Text className="text-primaryGrey ">{clientAddress}</Text>
                </View>
                <View className="basis-2/12">
                  <TouchableOpacity
                    onPress={() => {
                      try {
                        navigation.navigate('SelectAddress', {
                          taskerID: route.params.taskerID,
                          date: selectedDate,
                          time: timeValue,
                          description: description,
                        });
                      } catch (error) {
                        console.log(error);
                      }
                    }}>
                    <Icon name="plus" size={25} />
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </View>
        </View>
        {/* Confirm booking button */}
        <View className="mb-5" style={{marginHorizontal: RPW(8)}}>
          <Button
            title={t('Confirm Booking')}
            loading={loading}
            secondary
            onPress={submit}
          />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};
