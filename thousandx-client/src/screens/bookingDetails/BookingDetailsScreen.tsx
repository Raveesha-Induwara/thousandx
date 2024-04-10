import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Alert,
  Dimensions,
  StatusBar,
  ImageBackground,
  ActivityIndicator,
} from 'react-native';
import React, {useCallback, useState} from 'react';
import {Screen, useNav} from '../../navigation/RootNavigation';
import {SafeAreaView} from 'react-native-safe-area-context';
import AntDesign from 'react-native-vector-icons/AntDesign';
import {Colors} from '../../utils/Colors';
import FontAwesome6 from 'react-native-vector-icons/FontAwesome6';
import axios from 'axios';
import {useFocusEffect} from '@react-navigation/native';
import {useConnection} from '@sezenta/react-native-connection';
import {Button} from '../../components/rneui';

export const BookingDetailsScreen: Screen<'BookingDetails'> = ({route}) => {
  const navigation = useNav();
  const [booking, setBooking] = useState<any>([]);
  const [isLoading, setLoading] = useState(true);
  const connection = useConnection();

  //fetch Data From MongoDB
  useFocusEffect(
    useCallback(() => {
      const fetchData = async () => {
        setLoading(true);
        try {
          const res = await connection.get(
            `bookings/${route.params.bookingId}`,
          );
          setBooking(res.data);
        } catch (error) {
          console.log('Error', error);
        } finally {
          setLoading(false);
        }
      };
      fetchData();
    }, [connection]),
  );

  const cancelBooking = async () => {
    const canceledStatus = {
      status: 'cancelled',
    };
    try {
      await connection.post(
        `bookings/${route.params.bookingId}`,
        canceledStatus,
      );
    } catch (e) {
      console.log('Error', e);
    } finally {
      setLoading(false);
    }
  };

  /*Screen Navigation functions*/
  const goToTrackSericeScreen = () => {
    navigation.navigate('TrackService', {bookingId: route.params.bookingId});
  };
  const goToOrderInvoiceScreen = () => {
    navigation.navigate('OrderInvoice', {invoiceId: booking.invoiceId});
  };
  const goToNeedHelpScreen = () => {
    console.log('Help?');
  };
  const goToEditAddressScreen = () => {
    navigation.navigate('ManageScreen');
  };

  // Get screen dimension
  const screenWidth = Dimensions.get('window').width;

  // RPW is a function to set responsive width
  const RPW = (percentage: number) => {
    return (percentage / 100) * screenWidth;
  };

  // Alert function
  const alertBeforeCancel = () => {
    Alert.alert('Cancel?', 'Do you want to cancell this service', [
      {
        text: 'No',
        onPress: () => {
          console.log('No');
        },
      },
      {
        text: 'Yes',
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
      <View className="justify-center flex-1 bg-white">
        <ActivityIndicator size={'large'} color={Colors.PrimaryBlue} />
      </View>
    );
  } else {
    return (
      <SafeAreaView className="flex-1 bg-white">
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
                    Service
                  </Text>
                  <Text className="text-base font-semibold text-primaryBlack">
                    {booking.serviceMainCategory}
                  </Text>
                </View>

                <View className="p-4 basis-1/2">
                  <Text className="mb-0 text-sm font-bold text-primaryGrey">
                    Date
                  </Text>
                  <Text className="text-base font-semibold text-primaryBlack">
                    {booking.scheduledDate}
                  </Text>
                  <Text className="mt-3 mb-0 text-sm font-bold text-primaryGrey">
                    Time
                  </Text>
                  <Text className="text-base font-semibold text-primaryBlack">
                    {booking.timeSlot}
                  </Text>
                </View>
              </View>
              {/* Reschedule booking button */}
              {booking.status=="ongoing"?( <View className="flex-row justify-end mx-2 mt-3 ">
                <View className="flex-0.5">
                  <Button
                    title={'Reschedule'}
                    onPress={() => console.log('Rescheduled booking')}
                  />
                </View>
              </View>):(<View/>)}
             
            </View>

            {/* Location */}
            {/* My location */}
            <View className="flex w-full p-4 mt-4 bg-white border rounded-lg h-fit">
              <View className="flex flex-row justify-between pr-3">
                <Text className="text-sm font-bold text-primaryGrey">
                  Address
                </Text>

                <TouchableOpacity onPress={goToEditAddressScreen}>
                  <AntDesign
                    name="edit"
                    size={22}
                    // Inline Css added Unable to add Tailwind Css
                    // eslint-disable-next-line react-native/no-inline-styles
                    style={{
                      color: Colors.PrimaryBlack,
                      //alignSelf: 'center',
                      fontWeight: 'bold',
                    }}
                  />
                </TouchableOpacity>
              </View>
              <Text className="mt-2 mb-0 text-base font-semibold text-primaryBlack ">
                {booking.clientAddress}
              </Text>
            </View>
            {/* Service provider location */}
            <View className="flex w-full p-4 mt-4 bg-white border rounded-lg h-fit">
              <View className="flex-row items-baseline mb-3">
                <Text className="mr-3 text-sm font-bold text-primaryGrey">
                  Location
                </Text>
                <Text className="text-base font-semibold text-primaryBlack">
                  {booking.Taskerlocation}
                </Text>
              </View>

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

              {/* Buttons to track service and get help */}
              <View className="flex-row justify-between mt-4">
                {/* Need Help? button */}
                <View className="flex-1 bg-white">
                  <Button
                    title={'Need Help?'}
                    onPress={goToNeedHelpScreen}
                    white
                  />
                  {/* <CustomButton
                      text="Need Help?"
                      action={goToNeedHelpScreen}
                      flag={false}
                    /> */}
                </View>

                {/* Track service button */}
                <View className="flex-1 mx-2 bg-white ">
                  <Button
                    title={'TrackService'}
                    onPress={goToTrackSericeScreen}
                    white
                  />
                </View>
              </View>
            </View>
          </View>

          {/* Bottom  Buttons */}
          <View className="justify-between mx-4 mb-10 ">
            {/* Add reviews button */}
            <View className="flex-1 m-1">
              {booking.status == 'completed' ? (
                <Button
                  title={'Add Review'}
                  onPress={console.log('Reviews')}
                  primary
                />
              ) : (
                <View></View>
              )}

              {/*Cancell Booking button */}
              {booking.status == 'ongoing' ? (
                <Button
                  title={'Cancel Booking'}
                  onPress={alertBeforeCancel}
                  error
                />
              ) : (
                <View></View>
              )}

              {/* View invoice button */}
              <View className="flex-1 mt-2">
                <Button
                  title={'View Invoice'}
                  onPress={goToOrderInvoiceScreen}
                  secondary
                />
              </View>
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    );
  }
};
