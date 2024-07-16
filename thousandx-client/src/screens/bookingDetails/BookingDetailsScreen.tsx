import {
  View,
  ScrollView,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
  Image,
  Linking,
  StyleSheet,
} from 'react-native';
import {Text} from '../../components/rneui';
import React, {useCallback, useState} from 'react';
import {Screen, useNav} from '../../navigation/RootNavigation';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Ionicons from 'react-native-vector-icons/Ionicons';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import {Colors} from '../../utils/Colors';
import {useFocusEffect} from '@react-navigation/native';
import {useConnection, useUser} from '@sezenta/react-native-connection';
import {Button} from '../../components/rneui';
import {useTranslation} from 'react-i18next';
import {useMasterData} from '../../common/MasterData';

// interface Booking {
//   _id: string;
//   bookingID: string;
//   invoiceID: {
//     invoiceId: string;
//     bookingID: string;
//     taskerID: string;
//     customerID: string;
//     totalPrice: number;
//     subTotalPrice: number;
//     serviceFee: number;
//     promoDiscount: number;
//     items: [
//       {
//         itemName: string;
//         Quantity: string;
//         unitPrice: string;
//         totalPrice: string;
//       },
//     ];
//   };
//   taskerID: {
//     _id: string;
//     phone: string;
//     firstName: string;
//     lastName: string;
//     district: string;
//     homeTown: string;
//     profilePic: string;
//     serviceType: string;
//     subServiceCategory: string;
//     serviceCategory: string;
//     hourlyRate: number;
//     description: string;
//     noOfReviews: number;
//     averageRate: number;
//     NIC: string;
//     email: string;
//     dob: string;
//     address: string;
//   };
//   jobDescription: string;
//   scheduledDate: string;
//   timeSlot: string;
//   clientAddress: string;
//   status: string;
//   paymentMethod: string;
//   isAccepted: boolean;
// }

export const BookingDetailsScreen: Screen<'BookingDetails'> = ({route}) => {
  const {t} = useTranslation();
  const navigation = useNav();
  const connection = useConnection();
  const {getMasterDataValue} = useMasterData();
  const [booking, setBooking] = useState<any>([]);
  const [isLoading, setLoading] = useState(true);
  const user = useUser();

  console.log('userrrrrrrrrrr' + user);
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
          setLoading(false);
        } catch (error) {
          console.log('Error', error);
          Alert.alert('Error', 'something went wrong');
        }
        // finally {
        //   setLoading(false);
        // }
      };
      fetchData();
    }, [connection, route.params.bookingId]),
  );

  //cancel booking function
  const cancelBooking = async () => {
    try {
      await connection.patch(`bookings/update/${route.params.bookingId}`, {
        status: 'cancelled',
      });
      Alert.alert(t('Success'), t('Booking cancelled successfully'));
      navigation.goBack();
    } catch (e) {
      Alert.alert(t('Error'), t('Something went wrong'));
      console.log('Error', e);
      return;
    } finally {
      setLoading(false);
      const msg =
        user.firstName +
        ' ' +
        user.lastName +
        ' ' +
        'cancelled the booking on' +
        ' ' +
        booking.scheduledDate;
      sendNotification(msg);
    }
  };

  // Alert function before cancel booking
  const alertBeforeCancel = () => {
    Alert.alert(t('cancel ?'), t('do you want to cancel this booking'), [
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
        },
      },
    ]);
  };

  //send notification function
  const sendNotification = async (message: string) => {
    try {
      const res3 = await connection.get(
        `notification/fcm-token/${booking.taskerID?._id}`,
      );
      const token = res3.data[0].tokens;
      await connection.post('notification/send/', {
        token,
        message,
      });
      await connection.post(
        'notification/notification-tasker/',
        JSON.stringify({
          taskerID: booking.taskerID?._id,
          notification: message,
        }),
      );
    } catch (e) {
      console.log('Error ', e);
    }
  };

  //loading view when data set loading
  if (isLoading) {
    return (
      <View className="justify-center flex-1 bg-primaryWhite">
        <ActivityIndicator size={'large'} color={Colors.PrimaryBlue} />
        <Text className="mt-3 text-center text-primaryGrey">
          {t('Loading')}...
        </Text>
      </View>
    );
  } else {
    return (
      <>
        <ScrollView
          showsVerticalScrollIndicator={false}
          showsHorizontalScrollIndicator={false}
          className="flex-1 px-5 pt-4 bg-primaryWhite">
          {/* Booking id label */}

          <View className="">
            <Text className="text-[13px] font-semibold text-center text-SecondaryGreen  my-1">
              {t('Booking id:')} {booking.bookingID}
            </Text>
            <View className="absolute right-0">
              <Button
                title={t('cancel')}
                onPress={() => {
                  if (booking.isAccepted) {
                    Alert.alert(
                      t('Sorry'),
                      t(
                        'you can not cancel this booking.Contact service provider',
                      ),
                    );
                  } else {
                    alertBeforeCancel();
                  }
                }}
                size="sm"
                custom
                customColor="orange"
                customTextColor={Colors.PrimaryWhite}
              />
            </View>
          </View>

          {/* Booking Details */}

          <View className="pb-5 mt-5 mb-1 border-b-2 border-gray-200">
            <View className="flex-row ">
              <View className="items-center px-1 basis-1/12">
                <AntDesign
                  name="filetext1"
                  size={20}
                  color={Colors.SecondaryBlue}
                />
              </View>

              <View className="justify-center pl-2 text-left basis-11/12">
                <Text className="text-base font-semibold text-secondaryBlack">
                  {t('Booking details')}
                </Text>
                <Text className="mt-2 text-sm font-medium text-primaryGrey">
                  {getMasterDataValue(booking.taskerID?.serviceCategory)},{' '}
                  {getMasterDataValue(booking.taskerID?.subServiceCategory)}
                </Text>
                <Text className="mt-2 text-sm leading-6 text-justify text-primaryGrey">
                  {booking.jobDescription}
                </Text>
              </View>
            </View>

            {/* Address */}

            <View className="flex-row mt-2">
              <View className="items-center px-1 basis-1/12">
                <Ionicons
                  name="location-outline"
                  size={20}
                  color={Colors.SecondaryBlue}
                />
              </View>
              <View className="justify-center pl-2 text-left basis-11/12">
                <Text className="text-sm text-primaryGrey">
                  {booking.clientAddress !== undefined
                    ? booking.clientAddress
                    : t('No address added')}
                </Text>
              </View>
            </View>

            {/* Sheduled time and date */}
            <View className="flex-row items-center mt-2 ">
              <View className="items-center px-1 basis-1/12">
                <AntDesign
                  name="clockcircleo"
                  size={18}
                  color={Colors.SecondaryBlue}
                />
              </View>

              <View className="pl-2 text-left basis-11/12">
                <Text className="text-sm text-primaryGrey">
                  {booking.timeSlot}, {booking.scheduledDate}
                </Text>
              </View>
            </View>
          </View>

          {/* Tasker Detail Label */}

          <View className="flex-row py-4 border-b-2 border-gray-200">
            <View className="items-center justify-center p-2 basis-1/6">
              {/* tasker profile photo  */}
              {booking.taskerID?.profilePic ? (
                <Image
                  source={{uri: booking.taskerID?.profilePic}}
                  className="w-12 h-12 rounded-full"
                />
              ) : (
                <Image
                  source={require('../../assets/app-images/emptyProfile.jpg')}
                  className="w-12 h-12 rounded-full"
                  style={styles.Image}
                />
              )}
            </View>

            <View className="justify-center text-left basis-3/6">
              <Text className="text-sm  mb-[5px] text-SecondaryGrey">
                {' '}
                {booking.taskerID?.firstName} {booking.taskerID?.lastName}
              </Text>

              {/* Tasker Ratings */}
              <Text className="text-sm">
                <AntDesign name="star" size={14} color={Colors.PrimaryYellow} />
                <Text className="font-bold text-yellow-500">
                  {' '}
                  {booking.taskerID?.averageRate}{' '}
                </Text>
                <Text className="text-xs ">
                  ({booking.taskerID?.noOfReviews} {t('Reviews')})
                </Text>
              </Text>
            </View>

            {/* Contact icons */}
            <View className="flex flex-row-reverse items-center basis-2/6">
              <TouchableOpacity
                className="m-2 "
                onPress={() => {
                  let phone = String(booking.taskerID.phone);
                  let formattedPhoneNumber = `tel:${phone}`;
                  Linking.openURL(formattedPhoneNumber);
                }}>
                <AntDesign
                  name="phone"
                  size={22}
                  style={{color: Colors.SecondaryBlue}}
                />
              </TouchableOpacity>
              <TouchableOpacity
                className="m-2 mr-3"
                onPress={() => {
                  if (booking.taskerID?.phone) {
                    navigation.navigate('ChatScreen', {
                      phone: booking.taskerID.phone,
                      name:
                        `${booking.taskerID.firstName} ` +
                        ' ' +
                        `${
                          booking.taskerID.lastName
                            ? ` ${booking.taskerID.lastName}`
                            : ''
                        }`,
                      imageUrl: booking.taskerID.profilePic,
                    });
                  }
                }}>
                <AntDesign
                  name="message1"
                  size={22}
                  style={{color: Colors.SecondaryBlue}}
                />
              </TouchableOpacity>
            </View>
          </View>

          {/* Price Details */}
          <View className="flex-row py-4 my-2 border-b-2 border-gray-200">
            <View className="flex-row ">
              <View className="items-center px-1 pt-1 basis-1/12">
                {/* Dollar icon */}
                <FontAwesome
                  name="dollar"
                  size={20}
                  color={Colors.SecondaryBlue}
                />
              </View>

              <View className="justify-center pl-2 text-left basis-11/12">
                {/* Price Details label  and invoice button*/}

                <View className="flex-row items-center justify-between mb-1">
                  <Text className="text-base font-semibold text-secondaryBlack">
                    {t(' Price details')}
                  </Text>
                  <View className="">
                    <Button
                      title={t('Quotation')}
                      onPress={() => {
                        if (booking.quotation_id == null) {
                          Alert.alert(t('Sorry'), t('quotation not sent yet'));
                          return;
                        }
                        navigation.navigate('Quotation', {
                          quotation_id: booking.quotation_id._id,
                          tasker_id: booking.taskerID._id,
                          bookingStatus: booking.status,
                        });
                      }}
                      size="sm"
                      secondary
                    />
                  </View>
                </View>

                {/* Check whether the invoice was sent by tasker */}

                {booking.invoiceID ? (
                  <View>
                    {/* Sub total */}
                    <View className="flex-row justify-between mt-2">
                      <Text className="text-sm font-medium text-primaryGrey">
                        {t('Subtotal')}
                      </Text>
                      <Text className="text-sm font-medium text-primaryGrey">
                        {booking.invoiceID?.SubTotalPrice}
                      </Text>
                    </View>

                    {/* service fee */}
                    <View className="flex-row justify-between mt-2">
                      <Text className="text-sm font-medium text-primaryGrey">
                        {t('Service fee')}
                      </Text>
                      <Text className="text-sm font-medium text-primaryGrey">
                        {booking.invoiceID?.ServiceFee}
                      </Text>
                    </View>

                    {/* promo discount */}
                    <View className="flex-row justify-between mt-2">
                      <Text className="text-sm font-medium text-primaryGrey">
                        {t('Promo')}
                      </Text>
                      <Text className="text-sm font-medium text-primaryGrey">
                        {booking.invoiceID?.promoDiscount}
                      </Text>
                    </View>

                    {/* Total */}
                    <View className="flex-row justify-between mt-2">
                      <Text className="text-sm font-semibold text-primaryGrey">
                        {t('Total')}
                      </Text>
                      <Text className="text-sm font-medium text-primaryGrey">
                        {booking.invoiceID?.TotalPrice}
                      </Text>
                    </View>
                  </View>
                ) : null}

                {!booking.invoiceID && booking.quotation_id ? (
                  <View>
                    {/* Sub total */}
                    <View className="flex-row justify-between mt-2">
                      <Text className="text-sm font-medium text-primaryGrey">
                        {t('Subtotal')}
                      </Text>
                      <Text className="text-sm font-medium text-primaryGrey">
                        {booking.quotation_id?.SubTotalPrice}
                      </Text>
                    </View>

                    {/* service fee */}
                    <View className="flex-row justify-between mt-2">
                      <Text className="text-sm font-medium text-primaryGrey">
                        {t('Service fee')}
                      </Text>
                      <Text className="text-sm font-medium text-primaryGrey">
                        {booking.quotation_id.ServiceFee}
                      </Text>
                    </View>

                    {/* promo discount */}
                    <View className="flex-row justify-between mt-2">
                      <Text className="text-sm font-medium text-primaryGrey">
                        {t('Promo')}
                      </Text>
                      <Text className="text-sm font-medium text-primaryGrey">
                        {booking.quotation_id.promoDiscount}
                      </Text>
                    </View>

                    {/* Total */}
                    <View className="flex-row justify-between mt-2">
                      <Text className="text-sm font-semibold text-primaryGrey">
                        {t('Total')}
                      </Text>
                      <Text className="text-sm font-medium text-primaryGrey">
                        {booking.quotation_id.TotalPrice}
                      </Text>
                    </View>
                  </View>
                ) : null}
                {!booking.invoiceID && !booking.quotation_id ? (
                  <View>
                    <Text className="text-sm font-medium text-primaryGrey">
                      {t('Quotation not sent yet')}
                    </Text>
                  </View>
                ) : null}
              </View>
            </View>
          </View>
          <View className="flex-row pb-3 m-2 border-b-2 border-gray-200">
            <View className="items-center px-1 pt-1 basis-1/12">
              {booking.invoiceID?.isPaid ? (
                <View>
                  <FontAwesome
                    name="check-circle-o"
                    size={22}
                    color={Colors.SecondaryGreen}
                  />
                </View>
              ) : null}
            </View>
            {booking.invoiceID?.isPaid ? (
              <View className="flex-row justify-between pl-2 mt-2 basis-11/12">
                <Text className="text-sm font-medium text-primaryGrey">
                  {t('Paid with')}
                </Text>
                <Text className="text-sm font-medium text-primaryGrey">
                  {booking.invoiceID?.paymentMethod}
                </Text>
              </View>
            ) : (
              <View className="flex-row justify-between pl-2 mt-2 basis-11/12">
                <Text className="text-sm font-medium text-primaryGrey">
                  {t('Pay with')}
                </Text>
                <Text className="text-sm font-medium text-primaryGrey">
                  {booking.paymentMethod}
                </Text>
              </View>
            )}
          </View>
        </ScrollView>
        <View className="px-2 py-2 bg-primaryWhite">
          {booking.invoiceID ? (
            <Button
              title={t('View Invoice')}
              secondary
              onPress={() => {
                navigation.navigate('OrderInvoice', {
                  invoice_id: booking.invoiceID._id,
                });
              }}
            />
          ) : null}
        </View>
      </>
    );
  }
};

const styles = StyleSheet.create({
  Image: {
    borderWidth: 1,
    borderColor: 'gray',
  },
});
