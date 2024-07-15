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
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import Ionicons from 'react-native-vector-icons/Ionicons';
import SimpleLineIcons from 'react-native-vector-icons/SimpleLineIcons';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import {Colors} from '../../utils/Colors';
import {useFocusEffect} from '@react-navigation/native';
import {useConnection} from '@sezenta/react-native-connection';
import {Button} from '../../components/rneui';
import {useTranslation} from 'react-i18next';
import {useMasterData} from '../../common/MasterData';
//import {useMasterData} from '../../common/MasterData';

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

export const CompletedBookingDetailsScreen: Screen<
  'CompletedBookingDetails'
> = ({route}) => {
  const {t} = useTranslation();
  const navigation = useNav();
  const connection = useConnection();
  //const {getMasterDataValue} = useMasterData();
  const [booking, setBooking] = useState<any>([]);
  const [isLoading, setLoading] = useState(true);
  const {getMasterDataValue} = useMasterData();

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
          Alert.alert(t('Error'), t('something went wrong!'));
        }
      };
      fetchData();
    }, [connection, route.params.bookingId, t]),
  );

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
          <View className="mb-20">
            <View className="">
              <Text className="text-[13px] font-semibold text-center text-SecondaryGreen  my-1">
                {t('Booking id:')} {booking.bookingID}
              </Text>
              <View className="absolute right-0">
                <Button
                  title={t('help')}
                  onPress={() => {
                    navigation.navigate('FAQScreen');
                  }}
                  size="sm"
                  custom
                  customColor="orange"
                  customTextColor={Colors.PrimaryWhite}
                />
              </View>
            </View>

            {/* Description */}

            <View className="items-center justify-center py-5 border-b-2 border-gray-200">
              <Text className="my-1 text-lg font-semibold text-secondaryBlack">
                {t('Order Completed')}
              </Text>
              <Text className="text-sm text-primaryGrey">
                <Text className="text-sm font-medium text-secondaryBlue">
                  {booking.taskerID.firstName}
                </Text>{' '}
                {t('has completed your task')}
              </Text>
              <Text className="mt-1 text-sm text-primaryGrey">
                {t('Thanks for taking service from us')}
              </Text>
            </View>

            {/* Access Bar */}
            <View className="flex-row px-2 py-3 border-b-2 border-gray-200 justify-evenly">
              {/* Add reviews */}

              <TouchableOpacity
                onPress={() =>
                  navigation.navigate('RatingScreen', {
                    bookingId: booking._id,
                    taskerId: booking.taskerID._id,
                  })
                }>
                <View className="items-center justify-center ">
                  <View className="p-2 border rounded-full border-secondaryBlue">
                    <SimpleLineIcons
                      name="star"
                      size={25}
                      color={Colors.SecondaryBlue}
                    />
                  </View>
                  <Text className="mt-1 text-sm font-medium text-secondaryBlack">
                    {t('Review')}
                  </Text>
                </View>
              </TouchableOpacity>

              {/* Rebook this order */}
              <TouchableOpacity
                onPress={() =>
                  navigation.navigate('Scheduling', booking.taskerID._id)
                }>
                <View className="items-center justify-center ">
                  <View className="p-2 border rounded-full border-secondaryBlue">
                    <AntDesign
                      name="reload1"
                      size={25}
                      color={Colors.SecondaryBlue}
                    />
                  </View>

                  <Text className="mt-1 text-sm font-medium text-secondaryBlack">
                    {t('Rebook')}
                  </Text>
                </View>
              </TouchableOpacity>

              {/* Chat */}
              <TouchableOpacity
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
                <View className="items-center justify-center ">
                  <View className="p-2 border rounded-full border-secondaryBlue">
                    <Ionicons
                      name="chatbubble-ellipses-outline"
                      size={25}
                      color={Colors.SecondaryBlue}
                    />
                  </View>

                  <Text className="mt-1 text-sm font-medium text-secondaryBlack">
                    {t('Chat')}
                  </Text>
                </View>
              </TouchableOpacity>

              {/* Download Invoice */}
              <TouchableOpacity
                onPress={() => {
                  if (booking.invoiceID == null) {
                    Alert.alert(t('sorry'), t('invoice not sent yet'));
                    return;
                  }
                  navigation.navigate('OrderInvoice', {
                    invoice_id: booking.invoiceID._id,
                  });
                }}>
                <View className="items-center justify-center ">
                  <View className="p-2 border rounded-full border-secondaryBlue">
                    <MaterialIcons
                      name="download"
                      size={25}
                      color={Colors.SecondaryBlue}
                    />
                  </View>

                  <Text className="mt-1 text-sm font-medium text-secondaryBlack">
                    {t('Invoice')}
                  </Text>
                </View>
              </TouchableOpacity>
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
                    {getMasterDataValue(booking.taskerID.serviceCategory)},{' '}
                    {getMasterDataValue(booking.taskerID.subServiceCategory)}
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
              <TouchableOpacity
                onPress={() =>
                  navigation.navigate('TaskerProfile', {
                    taskerID: booking.taskerID._id,
                  })
                }>
                <View className="items-center justify-center p-2 basis-1/6">
                  {/* tasker profile photo  */}
                  {booking.taskerID.profilePic ? (
                    <Image
                      source={{uri: booking.taskerID.profilePic}}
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
              </TouchableOpacity>

              <View className="justify-center text-left basis-3/6">
                <Text className="text-sm  mb-[5px] text-SecondaryGrey">
                  {' '}
                  {booking.taskerID.firstName} {booking.taskerID.lastName}
                </Text>

                {/* Tasker Ratings */}
                <Text className="text-sm">
                  <AntDesign
                    name="star"
                    size={14}
                    color={Colors.PrimaryYellow}
                  />
                  <Text className="font-bold text-yellow-500">
                    {' '}
                    {booking.taskerID.averageRate}{' '}
                  </Text>
                  <Text className="text-xs ">
                    ({booking.taskerID.noOfReviews} {t('Reviews')})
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
                      {t('Price details')}
                    </Text>
                    <View className="">
                      <Button
                        title={t('Quotation')}
                        onPress={() => {
                          if (booking.quotation_id == null) {
                            Alert.alert(
                              t('Sorry'),
                              t('quotation not sent yet'),
                            );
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
                          {booking.invoiceID.SubTotalPrice}
                        </Text>
                      </View>

                      {/* service fee */}
                      <View className="flex-row justify-between mt-2">
                        <Text className="text-sm font-medium text-primaryGrey">
                          {t('Service fee')}
                        </Text>
                        <Text className="text-sm font-medium text-primaryGrey">
                          {booking.invoiceID.ServiceFee}
                        </Text>
                      </View>

                      {/* promo discount */}
                      <View className="flex-row justify-between mt-2">
                        <Text className="text-sm font-medium text-primaryGrey">
                          {t('Promo')}
                        </Text>
                        <Text className="text-sm font-medium text-primaryGrey">
                          {booking.invoiceID.promoDiscount}
                        </Text>
                      </View>

                      {/* Total */}
                      <View className="flex-row justify-between mt-2">
                        <Text className="text-sm font-semibold text-primaryGrey">
                          {t('Total')}
                        </Text>
                        <Text className="text-sm font-medium text-primaryGrey">
                          {booking.invoiceID.TotalPrice}
                        </Text>
                      </View>
                    </View>
                  ) : (
                    <View>
                      <Text className="text-sm font-medium text-primaryGrey">
                        {t('Invoice not sent yet')}
                      </Text>
                    </View>
                  )}
                </View>
              </View>
            </View>
            <View className="flex-row pb-3 m-2 border-b-2 border-gray-200">
              <View className="items-center px-1 pt-1 basis-1/12">
                {/* Dollar icon */}
                <FontAwesome
                  name="check-circle-o"
                  size={22}
                  color={Colors.SecondaryGreen}
                />
              </View>
              <View className="flex-row justify-between pl-2 mt-2 basis-11/12">
                <Text className="text-sm font-medium text-primaryGrey">
                  {t('Paid with')}
                </Text>
                <Text className="text-sm font-medium text-primaryGrey">
                  {booking.invoiceID?.paymentMethod || booking.paymentMethod}
                </Text>
              </View>
            </View>
          </View>
        </ScrollView>
        <View className="px-2 py-3 bg-primaryWhite">
          {/* View Invoice Button */}
          {booking.invoiceID ? (
            <Button
              title={t('View Invoice')}
              onPress={() => {
                navigation.navigate('OrderInvoice', {
                  invoice_id: booking.invoiceID._id,
                });
              }}
              size="md"
              secondary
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
