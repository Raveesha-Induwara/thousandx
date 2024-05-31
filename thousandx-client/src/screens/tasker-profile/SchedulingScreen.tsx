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
  const [text, onChangeText] = useState<string>('');
  const [timeValue, onChangeTimeValue] = useState<string>('');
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
    }, [initialAddress, selectedPaymentMethod, givenDate]),
  );
  const submit = useCallback(async () => {
    {
      selectedDate === '' ? setDateError(true) : setDateError(false);
      text === '' ? setError(true) : setError(false);
      method === undefined ? setPaymentError(true) : setPaymentError(false);
      // clientAddress === undefined
      //   ? setAddressError(true)
      //   : setAddressError(false);
    }
    try {
      if (selectedDate && text && method) {
        setLoading(true);
        const res = await connection.post('bookings/new', {
          clientID: user._id,
          taskerID: taskerID,
          jobDescription: text,
          scheduledDate: selectedDate,
          timeSlot: timeValue,
          clientAddress: clientAddress,
          paymentMethod: method,
        });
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
    text,
    navigation,
    method,
    taskerID,
    time,
    user._id,
  ]);

  return (
    <KeyboardAvoidingView className="flex-1 bg-primaryWhite">
      <StatusBar
        backgroundColor={Colors.PrimaryWhite}
        barStyle={'dark-content'}
      />
      <ScrollView showsVerticalScrollIndicator={false}>
        <View className="my-5 pb-5" style={{marginHorizontal: RPW(6)}}>
          {/* Calendar component */}
          <View className="mx-3">
            <Calendar
              onDayPress={day => {
                setSelectedDate(day.dateString);
                setDateError(false);
              }}
              markedDates={{
                [selectedDate]: {
                  selected: true,
                  disableTouchEvent: true,
                  selectedColor: 'orange',
                },
              }}
            />

            <View className="flex flex-row space-x-2 mt-10">
              <View className="pt-1">
                <Icon name="calendar-days" size={20} />
              </View>

              <View>
                <View className="flex-row space-x-2">
                  <Text className="text-base font-medium text-primaryBlack">
                    {t('Date')}
                  </Text>
                  {dateError === true ? (
                    <Text className="text-red-500">{t('(required)')}</Text>
                  ) : null}
                </View>
                {selectedDate === '' ? (
                  <Text className="text-gray-400">{t('Select Date')}</Text>
                ) : (
                  <Text className="text-primaryGrey">{selectedDate}</Text>
                )}
              </View>
            </View>

            <View>
              <View className="flex flex-row space-x-2 mt-10">
                <View className="pt-1">
                  <Icon name="clock" size={20} />
                </View>
                <View className="flex-grow">
                  <Text className="text-base font-medium text-primaryBlack">
                    {t('Time')}
                  </Text>
                </View>
              </View>
              <Input
                placeholder="Enter time"
                value={timeValue}
                onChangeText={onChangeTimeValue}
              />
            </View>

            {/* Task description input */}
            <View className=" mt-10">
              <Text className="text-base font-medium text-primaryBlack">
                {t('Task Description')}
              </Text>
              <View>
                <Input
                  placeholder="Enter your job details"
                  value={text}
                  onChangeText={onChangeText}
                  multiline={true}
                  numberOfLines={4}
                  maxLength={200}
                />
              </View>
            </View>
            <View>
              {/* Display error message */}
              {error ? (
                <View>
                  <Text className=" mt-2 text-red-500">
                    {t('Task description is required')}
                  </Text>
                </View>
              ) : null}
            </View>

            <View className=" mt-10 flex flex-row justify-between">
              <View className="flex flex-row space-x-2">
                <View className="pt-1">
                  <Icon name="money-bill" size={20} />
                </View>

                <View>
                  <Text className="text-base font-medium text-primaryBlack">
                    {t('Payment Method')}
                  </Text>
                  {paymentError ? (
                    <Text className="text-red-500">
                      {t('Payment method is required')}
                    </Text>
                  ) : (
                    <Text className="text-primaryGrey">{method}</Text>
                  )}
                </View>
              </View>

              <TouchableOpacity
                onPress={() => {
                  try {
                    navigation.navigate('PaymentMethod', {
                      taskerID: taskerID,
                      date: selectedDate,
                      time: '',
                      description: text,
                    });
                  } catch (error) {
                    console.log(error);
                  }
                }}>
                <Icon name="plus" size={25} />
              </TouchableOpacity>
            </View>

            <View className=" mt-10 flex flex-row justify-between">
              <View className="flex flex-row space-x-3">
                <View className="pt-1">
                  <Icon name="location-dot" size={20} />
                </View>

                <View>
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
              </View>
              <TouchableOpacity
                onPress={() => {
                  try {
                    navigation.navigate('SelectAddress', {
                      taskerID: route.params.taskerID,
                      date: selectedDate,
                      time: timeValue,
                      description: text,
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
