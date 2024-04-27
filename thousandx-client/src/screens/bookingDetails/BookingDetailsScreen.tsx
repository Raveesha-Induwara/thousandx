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
import AntDesign from 'react-native-vector-icons/AntDesign';
import {Colors} from '../../utils/Colors';
import {useFocusEffect} from '@react-navigation/native';
import {useConnection} from '@sezenta/react-native-connection';
import {Button} from '../../components/rneui';
import {useTranslation} from 'react-i18next';
import {useMasterData} from '../../common/MasterData';

export const BookingDetailsScreen: Screen<'BookingDetails'> = ({route}) => {
  const {t} = useTranslation();
  const navigation = useNav();
  const connection = useConnection();
  const {getMasterDataValue} = useMasterData();
  const [booking, setBooking] = useState<any>([]);
  const [isLoading, setLoading] = useState(true);

  //fetch Data From MongoDB
  useFocusEffect(
    useCallback(() => {
      const fetchData = async () => {
        setLoading(true);
        try {
          const res = await connection.get(
            `bookings/client/${route.params.bookingId}`,
          );
          setBooking(res.data);
        } catch (error) {
          console.log('Error', error);
        } finally {
          setLoading(false);
        }
      };
      fetchData();
    }, [connection, route.params.bookingId]),
  );

  //cancell booking function
  const cancelBooking = async () => {
    try {
      await connection.patch(`bookings/${route.params.bookingId}`, {
        status: 'cancelled',
      });
    } catch (e) {
      console.log('Error', e);
    } finally {
      setLoading(false);
    }
  };

  // Alert function before cancel booking
  const alertBeforeCancel = () => {
    Alert.alert(t('Cancel?'), t('Do you want to cancell this service'), [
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
                    {t('Service')}
                  </Text>
                  <Text className="text-base font-medium text-primaryBlack">
                    {booking.taskerID.subServiceCategory}
                  </Text>
                </View>

                <View className="p-4 basis-1/2">
                  <Text className="mb-0 text-sm font-bold text-primaryGrey">
                    {t('Date')}
                  </Text>
                  <Text className="text-base font-medium text-primaryBlack">
                    {booking.scheduledDate}
                  </Text>
                  <Text className="mt-3 mb-0 text-sm font-bold text-primaryGrey">
                    {t('Time')}
                  </Text>
                  <Text className="text-base font-medium text-primaryBlack">
                    {booking.timeSlot}
                  </Text>
                </View>
              </View>

              {/* Reschedule booking button */}

              {booking.status === 'ongoing' ? (
                <View className="flex-row justify-end mx-2 mt-3 ">
                  <View className="flex-0.5">
                    <Button
                      title={t('Reschedule')}
                      onPress={() => console.log('Rescheduled booking')}
                    />
                  </View>
                </View>
              ) : (
                <View />
              )}
            </View>

            {/* Location */}

            <View className="flex w-full p-4 mt-4 border rounded-lg bg-primaryWhite h-fit">
              <View className="flex flex-row justify-between pr-3">
                <Text className="text-sm font-bold text-primaryGrey">
                  {t('Address')}
                </Text>

                <TouchableOpacity
                  onPress={() => {
                    navigation.navigate('AddressManage');
                  }}>
                  <AntDesign
                    name="edit"
                    size={22}
                    style={{
                      color: Colors.PrimaryBlack,
                      fontWeight: 'bold',
                    }}
                  />
                </TouchableOpacity>
              </View>
              <Text className="mt-2 mb-0 text-base font-medium text-primaryBlack ">
                {booking.clientAddress !== undefined
                  ? booking.clientAddress
                  : 'No address added'}
              </Text>
            </View>

            {/* Service provider location */}
            <View className="flex w-full p-4 mt-4 border rounded-lg bg-primaryWhite h-fit">
              <View className="flex-row items-baseline mb-3">
                <Text className="mr-3 text-sm font-bold text-primaryGrey">
                  {t('Location')}
                </Text>
                <Text className="text-base font-medium text-primaryBlack">
                  {getMasterDataValue(booking.taskerID.homeTown)}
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
                <View className="flex-1 bg-primaryWhite">
                  <Button
                    title={t('Need Help?')}
                    onPress={() => {
                      console.log('Help?');
                    }}
                    white
                  />
                </View>

                {/* Track service button */}
                <View className="flex-1 mx-2 bg-primaryWhite">
                  <Button
                    title={t('TrackService')}
                    onPress={() => {
                      navigation.navigate('TrackService', {
                        bookingId: route.params.bookingId,
                      });
                    }}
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
              {booking.status === 'completed' ? (
                <Button
                  title={t('Add Review')}
                  onPress={() => {
                    navigation.navigate('RatingScreen', {
                      bookingId: route.params.bookingId,
                      taskerId: booking.taskerID._id,
                    });
                    console.log('Add reviews');
                  }}
                />
              ) : (
                <View />
              )}

              {/*Cancell Booking button */}
              {booking.status === 'ongoing' ? (
                <Button
                  title={t('Cancel Booking')}
                  onPress={alertBeforeCancel}
                  error
                />
              ) : (
                <View />
              )}

              {/* View invoice button */}
              <View className="flex-1 mt-2">
                <Button
                  title={t('View Invoice')}
                  onPress={() => {
                    navigation.navigate('OrderInvoice', {
                      invoiceId: booking.invoiceID,
                    });
                  }}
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
