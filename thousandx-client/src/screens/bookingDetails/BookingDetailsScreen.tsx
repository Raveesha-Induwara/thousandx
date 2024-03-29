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
import {Button} from '@rneui/themed';
import {useConnection} from '@sezenta/react-native-connection';

// interface for booking data set
// interface Booking {
//   _id: string;
//   clientName: string;
//   taskerName: string;
//   serviceMainCategory: string;
//   serviceSubCategory: string;
//   jobDescription: string;
//   scheduledDate: string;
//   timeSlot: string;
//   clientAddress: string;
//   status: string;
// }

export const BookingDetailsScreen: Screen<'BookingDetails'> = ({route}) => {
  const navigation = useNav();
  const [booking, setBooking] = useState<any>([]);
  const [isLoading, setLoading] = useState(true);
  const connection = useConnection();

  // const fetchDataFromMongoDB = async () => {
  //   axios
  //     .get(`http://10.0.2.2:3000/dev/api/v1/bookings/${route.params.bookingId}`)
  //     .then(res => {
  //       //console.log(res.data);
  //       setBooking(res.data);
  //       setLoading(false);
  //     })
  //     .catch(err => {
  //       console.log(err);
  //     });
  // };

  const fetchDataFromMongoDB = () => {
    try {
      const res = connection.get(`bookings/${route.params.bookingId}`);
      res.then(res => {
        setBooking(res.data);
        setLoading(false);
      });
    } catch (e) {
      console.log('Error', e);
    }
  };

  useFocusEffect(
    useCallback(() => {
      fetchDataFromMongoDB();
    }, [connection]),
  );

  //change booking status to cancelled
  // const canceledStatus = {
  //   status: 'cancelled',
  // };
  // const cancelBooking = async () => {
  //   axios
  //     .patch(
  //       `http://10.0.2.2:3000/dev/api/v1/bookings/${route.params.bookingId}`,
  //       canceledStatus,
  //     )
  //     .then(res => {
  //       console.log(res.data);
  //     })
  //     .catch(err => {
  //       console.log(err);
  //     });
  // };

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
      <View className="justify-center flex-1">
        <ActivityIndicator size={'large'} color={Colors.PrimaryBlue} />
      </View>
    );
  } else {
    return (
      <SafeAreaView className="flex-1 ">
        <StatusBar
          backgroundColor={Colors.PrimaryWhite}
          barStyle={'dark-content'}
        />
        <View className="flex-1">
          {/* profile linked headerNav */}

          <View className="py-10 shadow-sm rounded-b-3xl">
            <View
              className="flex-row justify-between"
              style={{marginHorizontal: RPW(6)}}>
              <TouchableOpacity onPress={() => navigation.goBack()}>
                <FontAwesome6
                  name="angle-left"
                  size={35}
                  color={Colors.PrimaryBlack}
                />
              </TouchableOpacity>
              <View className="">
                <TouchableOpacity>
                  <Text className="text-2xl font-extrabold text-primaryBlack">
                    {booking.taskerName}
                  </Text>
                </TouchableOpacity>
              </View>
              <View />
            </View>
          </View>

          <ScrollView
            showsVerticalScrollIndicator={false}
            showsHorizontalScrollIndicator={false}>
            {/* details view */}

            <View className="flex-grow w-screen p-6 mb-10">
              {/* Initial details label */}
              <View className="flex flex-row bg-white rounded-lg shadow-sm h-fit">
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

                  {/* Reschedule booking button */}
                  <View className="justify-center mt-3">
                    <Button
                      title={'Reschedule'}
                      onPress={() => console.log('Reschedule booking!')}
                      style={{
                        backgroundColor: Colors.PrimaryWhite,
                        borderColor: Colors.PrimaryBlue,
                      }}
                    />
                  </View>
                  {/* <TouchableOpacity>
                    <View className="justify-center p-1 mt-5 border-[1px] rounded-md border-primaryBlue">
                      <Text className="self-center text-base font-bold text-primaryBlue">
                        Reschedule
                      </Text>
                    </View>
                  </TouchableOpacity> */}
                </View>
              </View>

              {/* Location */}
              {/* My location */}
              <View className="flex w-full p-4 mt-4 bg-white rounded-lg shadow-sm h-fit">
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
              <View className="flex w-full p-4 mt-4 bg-white rounded-lg drop-shadow-lg h-fit">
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
                  <View className="flex-1 bg-white ">
                    <Button title={'Need Help?'} onPress={goToNeedHelpScreen} />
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
                    />
                    {/* <CustomButton
                      text="Track service"
                      action={goToTrackSericeScreen}
                      flag={false}
                    /> */}
                  </View>
                </View>
              </View>
            </View>
          </ScrollView>

          {/* Bottom fixed Buttons */}

          <View className="absolute bottom-0 flex-row justify-between m-0 mx-4 mb-2">
            {/*Cancell Booking button */}
            <View className="flex-1 m-1 bg-transparent">
              <Button title={'Cancel Booking'} onPress={alertBeforeCancel} />
              {/* <CustomButton
                text="Cancell Booking"
                action={alertBeforeCancel}
                flag={false}
              /> */}
            </View>
            {/* View invoice button */}
            <View className="flex-1 m-1 bg-transparent ">
              {/* <CustomButton
                text="View invoice"
                action={goToOrderInvoiceScreen}
                flag={true}
              /> */}
              <Button title={'View Invoice'} onPress={goToOrderInvoiceScreen} />
            </View>
          </View>
        </View>
      </SafeAreaView>
    );
  }
};
