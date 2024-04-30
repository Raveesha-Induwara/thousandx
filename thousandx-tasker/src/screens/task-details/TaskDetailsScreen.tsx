import {
  View,
  ScrollView,
  TouchableOpacity,
  Alert,
  StatusBar,
  ImageBackground,
  ActivityIndicator,
} from 'react-native';
import {Text} from '../../components/rneui';
import React, {useCallback, useState} from 'react';
import {Screen, useNav} from '../../navigation/RootNavigation';
import {SafeAreaView} from 'react-native-safe-area-context';
import {Colors} from '../../utils/Colors';
import {useFocusEffect} from '@react-navigation/native';
import {useConnection} from '@sezenta/react-native-connection';
import {Button} from '../../components/rneui';
import {useTranslation} from 'react-i18next';

// interface for bookings' data set
interface task {
  _id: string;
  bookingID: string;
  InvoiceID?: string;
  taskerID: string;
  clientID: {
    _id: string;
    phone: string;
    status: string;
    firstName: string;
    lastName: string;
    district: string;
    homeTown: string;
    profilePic: string;
    email: string;
    address: string;
    dob: string;
  };
  jobDescription: string;
  scheduledDate: string;
  timeSlot: string;
  clientAddress: string;
  paymentMethod: string;
  status: string;
  isAccepted: boolean;
}

export const TaskDetailsScreen: Screen<'TaskDetails'> = ({route}) => {
  const navigation = useNav();
  const [task, setTask] = useState<any>([]);
  const [isLoading, setLoading] = useState(true);
  const connection = useConnection();
  const {t} = useTranslation();

  //fetch Data From MongoDB
  useFocusEffect(
    useCallback(() => {
      const fetchData = async () => {
        setLoading(true);
        try {
          const res = await connection.get(
            `bookings/tasker/${route.params.taskId}`,
          );
          setTask(res.data);
        } catch (error) {
          console.log('Error', error);
        } finally {
          setLoading(false);
        }
      };
      fetchData();
    }, [connection, route.params.taskId]),
  );

  const cancelBooking = async () => {
    const canceledStatus = {
      status: 'cancelled',
    };
    try {
      await connection.patch(`bookings/update/${route.params.taskId}`, {
        isAccepted: false,
      });
    } catch (e) {
      console.log('Error', e);
    } finally {
      setLoading(false);
    }
  };

  const acceptBooking = async () => {
    try {
      var today = new Date();
      const todayDate = today.toISOString().split('T')[0];
      await connection.patch(`bookings/update/${route.params.taskId}`, {
        isAccepted: true,
        acceptedDate: todayDate,
      });
      Alert.alert(t('Accepted'), t('Booking Succesfully Accepted')),
        [navigation.goBack()];
    } catch (e) {
      console.log('Error', e);
    } finally {
      setLoading(false);
    }
  };

  // Function to navigate to Booking Invoice Screen
  const goToBookingInvoiceScreen = () => {
    navigation.navigate('BookingInvoice', {
      booking_id: task._id,
      customer_id: task.clientID._id,
      invoice_id: task.invoiceID,
    });
  };

  // Alert function
  const alertBeforeCancel = () => {
    Alert.alert(t('Cancel?'), t('Do you want to cancell this Booking'), [
      {
        text: t('No'),
        onPress: () => {
          console.log('No');
        },
      },
      {
        text: t('Yes'),
        onPress: () => {
          cancelBooking();
          navigation.goBack();
        },
      },
    ]);
  };

  //loading view when data set loading
  if (isLoading) {
    return (
      <View className="justify-center flex-1 bg-primaryWhite">
        <ActivityIndicator size={'large'} color={Colors.PrimaryBlue} />
      </View>
    );
  } else {
    return (
      <SafeAreaView className="flex-1 bg-primaryWhite">
        <StatusBar
          backgroundColor={Colors.PrimaryWhite}
          barStyle={'dark-content'}
        />
        <ScrollView
          showsVerticalScrollIndicator={false}
          showsHorizontalScrollIndicator={false}>
          {/* details view */}

          <View className="flex-grow w-screen px-5 mb-5">
            {/* Initial details label */}
            <View className="pb-5 border rounded-lg">
              <View className="flex-row h-fit">
                <View className="p-4 basis-1/2">
                  <Text className="mb-0 text-sm font-bold text-primaryGrey">
                    {t('Client Name')}
                  </Text>
                  <TouchableOpacity>
                    <Text className="text-base text-primaryBlack">
                      {task.clientID.firstName} {task.clientID.lastName}
                    </Text>
                  </TouchableOpacity>

                  <Text className="mt-3 mb-0 text-sm font-bold text-primaryGrey">
                    {t('Booking ID')}
                  </Text>
                  <Text className="text-base text-primaryBlack">
                    {task.bookingID}
                  </Text>
                </View>

                <View className="p-4 basis-1/2">
                  <Text className="mb-0 text-sm font-bold text-primaryGrey">
                    {t('Date')}
                  </Text>
                  <Text className="text-base text-primaryBlack">
                    {task.scheduledDate}
                  </Text>
                  <Text className="mt-3 mb-0 text-sm font-bold text-primaryGrey">
                    {t('Time')}
                  </Text>
                  <Text className="text-base text-primaryBlack">
                    {task.timeSlot}
                  </Text>
                </View>
              </View>
            </View>

            {/* Job details */}
            <View className="w-full p-4 mt-4 border rounded-lg bg-primaryWhite h-fit">
              <View className="flex-col items-baseline mb-3">
                <Text className="mr-3 text-sm font-bold text-primaryGrey">
                  {t('Task details')}
                </Text>
                <Text className="text-base text-primaryBlack">
                  {task.jobDescription}
                </Text>
              </View>
            </View>
            {/* Client location */}
            <View className="flex w-full p-4 mt-4 border rounded-lg bg-primaryWhite h-fit">
              <View className="flex flex-row justify-between pr-3">
                <Text className="text-sm font-bold text-primaryGrey">
                  {t('Client location')}
                </Text>
              </View>
              <Text className="mt-2 mb-2 text-base text-primaryBlack ">
                {task.clientAddress}
              </Text>
              {/* Map */}
              <TouchableOpacity>
                <ImageBackground
                  source={require('../../assets/app-images/locationTemp.png')}>
                  <View className="h-40">
                    {/* <MapView
                        className="w-full h-full"
                        initialRegion={{
                          latitude: 37.78825,
                          longitude: -122.4324,
                          latitudeDelta: 0.0922,
                          longitudeDelta: 0.0421,
                        }}
                      /> */}
                  </View>
                </ImageBackground>
              </TouchableOpacity>
            </View>
          </View>

          {/* Bottom  Buttons */}
          <View className="justify-between mx-4 mb-10 ">
            <View className="flex-1 m-1">
              {/*Accept Booking button */}
              {task.status === 'ongoing' ? (
                task.isAccepted ? (
                  <View>
                    <Button
                      title={t('Cancel Booking')}
                      onPress={alertBeforeCancel}
                      error
                      loading={isLoading}
                    />
                  </View>
                ) : (
                  <Button
                    title={t('Accept Booking')}
                    onPress={acceptBooking}
                    secondary
                    loading={isLoading}
                  />
                )
              ) : (
                <View />
              )}
            </View>

            {/*  Button to Add and View Invoice*/}

            <View className="flex-1 mt-2">
              {task.isAccepted ? (
                task.invoiceID ? (
                  <View>
                    <Button
                      title={t('Edit Invoice')}
                      onPress={goToBookingInvoiceScreen}
                      secondary
                    />
                  </View>
                ) : (
                  <Button
                    title={t('Add Invoice')}
                    onPress={goToBookingInvoiceScreen}
                    secondary
                  />
                )
              ) : (
                <View />
              )}
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    );
  }
};
