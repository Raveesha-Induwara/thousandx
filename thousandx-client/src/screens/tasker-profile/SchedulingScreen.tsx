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
import React, {useCallback, useEffect} from 'react';
import {useTranslation} from 'react-i18next';
import {Calendar} from 'react-native-calendars';
import {useState} from 'react';
import {Colors} from '../../utils/Colors';
import Icon from 'react-native-vector-icons/FontAwesome6';
import {useUser, useConnection} from '@sezenta/react-native-connection';
import {useFocusEffect} from '@react-navigation/native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Arrow from 'react-native-vector-icons/MaterialIcons';
import DateTimePicker from '@react-native-community/datetimepicker';

// Get screen dimension
const screenWidth = Dimensions.get('window').width;
// RPW is a function to set responsive width
const RPW = (percentage: number) => {
  return (percentage / 100) * screenWidth;
};

export const SchedulingScreen: Screen<'Scheduling'> = ({route}) => {
  const {
    taskerID,
    address: initialAddress,
    paymentMethod: paymentMethod,
  } = route.params;
  const today = new Date();
  const todayDate = today.toISOString().split('T')[0];
  const user = useUser();
  const connection = useConnection();
  const navigation = useNav();
  const {t} = useTranslation();
  const [loading, setLoading] = useState<boolean>(false);
  const [description, onChangeDescription] = useState<string>('');
  const [descriptionErrorMsg, setDescriptionErrorMsg] = useState<string>();
  const [timeValue, onChangeTimeValue] = useState<string>('any time');
  const [selectedDate, setSelectedDate] = useState<string>(todayDate);
  const [tasksDates, setTasksDates] = useState<Array<any>>([]);
  const [dateErrorMsg, setDateErrorMsg] = useState<string>('');
  const [paymentError, setPaymentError] = useState<boolean>(false);
  const [clientAddress, setClientAddress] = useState<string | undefined>(
    initialAddress,
  );
  const [method, setMethod] = useState<string | undefined>(paymentMethod);

  //time picker
  const [date, setDate] = useState(new Date(1598051730000));
  const [mode, setMode] = useState('date');
  const [show, setShow] = useState(false);

  const onChange = (event: any, selectedDate: any) => {
    const currentDate = selectedDate;
    setShow(false);
    setDate(currentDate);
    onChangeTimeValue(currentDate.toLocaleTimeString());
  };
  const showMode = (currentMode: any) => {
    setShow(true);
    setMode(currentMode);
  };
  // const showDatepicker = () => {
  //   showMode('date');
  // };

  const showTimepicker = () => {
    showMode('time');
  };

  // Get all ongoing tasks dates of the tasker
  useEffect(() => {
    try {
      const response = connection.get(
        `bookings/ongoing/dates/tasker/${taskerID}`,
      );
      response.then(res => {
        setTasksDates(res.data);
      });
    } catch (error) {
      console.log('Error', error);
    }
  }, [connection, taskerID]);

  // Collection of dates that have to be marked. Default = {}
  let dates: any = {};
  // Mark the dates of the ongoing tasks with custom styles
  tasksDates.forEach(
    item =>
      (dates[item.scheduledDate] = {
        customStyles: {
          container: {backgroundColor: Colors.SecondaryBlue, elevation: 2},
          text: {color: 'white'},
        },
      }),
  );

  // keeping the values of address and payment
  useFocusEffect(
    useCallback(() => {
      initialAddress && setClientAddress(initialAddress);
      paymentMethod && setMethod(paymentMethod);
    }, [initialAddress, paymentMethod]),
  );

  // Send notification to the tasker
  const sendNotification = useCallback(async () => {
    const res3 = await connection.get(`notification/fcm-token/${taskerID}`);
    const token = res3.data[0].tokens;
    console.log('User fcm token', res3.data[0].tokens[0].fcmToken);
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
  }, [connection, taskerID, user.firstName, user.lastName]);

  const submit = useCallback(async () => {
    if (selectedDate === '') {
      setDateErrorMsg(t('Date is required'));
    }
    if (description === '') {
      setDescriptionErrorMsg(t('Description is required'));
    }
    method === undefined ? setPaymentError(true) : setPaymentError(false);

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
      Alert.alert('Booking not successful, try again');
    } finally {
      setLoading(false);
    }
  }, [
    selectedDate,
    description,
    method,
    t,
    connection,
    user._id,
    taskerID,
    timeValue,
    clientAddress,
    sendNotification,
    navigation,
  ]);

  return (
    <KeyboardAvoidingView className="flex-1 bg-primaryWhite">
      <StatusBar
        backgroundColor={Colors.PrimaryWhite}
        barStyle={'dark-content'}
      />
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={{marginHorizontal: RPW(2)}}>
          {/* Calendar component */}
          <Calendar
            onDayPress={(day: any) => {
              setSelectedDate(day.dateString);
            }}
            markedDates={{
              [selectedDate]: {
                selected: true,
                disableTouchEvent: true,
                selectedColor: 'orange',
              },
              ...dates,
            }}
            markingType="custom"
            renderArrow={(direction: string) =>
              direction === 'right' ? (
                <Arrow
                  name="keyboard-arrow-right"
                  size={30}
                  color={Colors.SecondaryBlue}
                />
              ) : (
                <Arrow
                  name="keyboard-arrow-left"
                  size={30}
                  color={Colors.SecondaryBlue}
                />
              )
            }
            firstDay={1} // If firstDay=1 week starts from Monday.
          />
        </View>

        <View className="mb-8" style={{marginHorizontal: RPW(6)}}>
          <View className="flex-row items-center my-5">
            <View className="w-5 h-5 rounded-full bg-secondaryBlue" />
            <View className="ml-4">
              <Text className="text-sm font-normal text-primaryGrey">
                {t('scheduled bookings on that date.')}
              </Text>
            </View>
          </View>

          {/* Select Date */}
          <View className="flex flex-row mt-8 space-x-2 ">
            <View className="items-center mt-1 basis-1/12">
              <Icon name="calendar-days" size={18} />
            </View>

            <View className=" basis-10/12">
              <View className="flex-row ">
                <Text className="text-base font-medium text-primaryBlack">
                  {t('Date')}
                </Text>
              </View>
              <Input
                placeholder="Select Date"
                disabled={true}
                value={selectedDate}
                errorMessage={selectedDate === '' ? dateErrorMsg : ''}
              />
            </View>
          </View>

          {/* Time Input */}
          <View>
            <View className="flex flex-row mt-5 space-x-2">
              <View className="mt-1 basis-1/12">
                <Icon name="clock" size={18} />
              </View>
              <View className="font-medium basis-10/12 text-primaryBlack">
                <Text className="text-base font-medium text-primaryBlack">
                  {t('Time')}
                </Text>
                <TouchableOpacity onPress={showTimepicker}>
                  <Input
                    placeholder="Enter time"
                    value={timeValue}
                    onChangeText={onChangeTimeValue}
                    disabled={true}
                  />
                </TouchableOpacity>
                {show && (
                  <DateTimePicker
                    testID="dateTimePicker"
                    value={date}
                    mode={mode}
                    display="spinner"
                    is24Hour={false}
                    onChange={onChange}
                  />
                )}
              </View>
            </View>
          </View>

          {/* Task description input */}
          <View className="flex flex-row mt-5 space-x-2">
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
                onChange={() => setDescriptionErrorMsg('')}
                multiline={true}
                errorMessage={descriptionErrorMsg}
              />
            </View>
          </View>

          {/* Payment method */}
          <View className="flex flex-row justify-between mt-8">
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
              <View className="items-center basis-2/12">
                <TouchableOpacity
                  onPress={() => {
                    try {
                      navigation.navigate('PaymentMethod', {
                        taskerID: taskerID,
                      });
                      setPaymentError(false);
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
          <View className="flex flex-row justify-between mt-8 ">
            <View className="flex-row flex-1 space-x-2">
              <View className="pt-1 basis-1/12">
                <Icon name="location-dot" size={18} />
              </View>

              <View className="basis-9/12">
                <Text className="text-base font-medium text-primaryBlack">
                  {t('Address')}
                </Text>
                <Text className="text-primaryGrey ">{clientAddress}</Text>
              </View>
              <View className="items-center basis-2/12">
                <TouchableOpacity
                  onPress={() => {
                    try {
                      navigation.navigate('SelectAddress', {
                        taskerID: taskerID,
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

        {/* Confirm booking button */}
        <View className="mb-5" style={{marginHorizontal: RPW(6)}}>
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
