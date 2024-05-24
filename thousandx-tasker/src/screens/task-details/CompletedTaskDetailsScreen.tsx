import {
  View,
  ScrollView,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
  Image,
  Linking,
} from 'react-native';
import {Text} from '../../components/rneui';
import React, {useCallback, useState} from 'react';
import {Screen, useNav} from '../../navigation/RootNavigation';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Ionicons from 'react-native-vector-icons/Ionicons';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import {Colors} from '../../utils/Colors';
import {useFocusEffect} from '@react-navigation/native';
import {useConnection} from '@sezenta/react-native-connection';
import {Button} from '../../components/rneui';
import {useTranslation} from 'react-i18next';
import {useMasterData} from '../../common/MasterData';
import StarRating from 'react-native-star-rating';

interface task {
  _id: string;
  bookingID: string;
  invoiceID: {
    _id: string;
    invoiceId: string;
    bookingID: string;
    taskerID: string;
    customerID: string;
    totalPrice: number;
    subTotalPrice: number;
    serviceFee: number;
    promoDiscount: number;
    items: [
      {
        itemName: string;
        Quantity: string;
        unitPrice: string;
        totalPrice: string;
      },
    ];
  };
  taskerID: string;
  clientID: {
    _id: string;
    phone: string;
    status: string;
    address: [string];
    district: string;
    homeTown: string;
    profilePic: string;
    email: string;
    firstName: string;
    lastName: string;
  };
  jobDescription: string;
  scheduledDate: string;
  timeSlot: string;
  clientAddress: string;
  status: string;
  paymentMethod: string;
  isAccepted: boolean;
}

interface review {
  _id: string;
  bookingID: string;
  taskerID: string;
  clientID: {
    firstName: string;
    lastName: string;
    profilePic: string;
  };
  comment: string;
  rate: number;
  date: string;
}

export const CompletedTaskDetailsScreen: Screen<'CompletedTaskDetails'> = ({
  route,
}) => {
  const {t} = useTranslation();
  const navigation = useNav();
  const connection = useConnection();
  const {getMasterDataValue} = useMasterData();
  const [booking, setBooking] = useState<any>([]);
  const [review, setReview] = useState<review>();
  const [isLoading, setLoading] = useState(true);

  //fetch Data From MongoDB
  useFocusEffect(
    useCallback(() => {
      const fetchData = async () => {
        setLoading(true);
        try {
          const res = await connection.get(
            `bookings/tasker/${route.params.taskId}`,
          );
          setBooking(res.data);
          // const feedback = await connection.get(
          //   `reviews/booking/${booking._id}`,
          // );
          // setReview(feedback.data);

          setLoading(false);
        } catch (error) {
          console.log('Error', error);
          Alert.alert('Error', 'something went wrong!');
        }
      };
      fetchData();
    }, [connection, route.params.taskId]),
  );

  //cancell booking function
  const cancelTask = async () => {
    try {
      await connection.patch(`bookings/${route.params.taskId}`, {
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
    Alert.alert(t('cancell ?'), t('do you want to cancell this booking'), [
      {
        text: t('No'),
        onPress: () => {
          console.log('No');
        },
      },
      {
        text: t('Yes'),
        onPress: () => {
          cancelTask();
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
      <ScrollView
        showsVerticalScrollIndicator={false}
        showsHorizontalScrollIndicator={false}
        className="flex-1 px-5 pt-4 bg-primaryWhite">
        {/* Booking id label */}
        <View className="mb-20">
          <View className="">
            <Text className="text-[13px] font-semibold text-center text-SecondaryGreen  my-1">
              Task id: {booking.bookingID}
            </Text>
            <View className="absolute right-0">
              <Button
                title={t('help')}
                onPress={() => {
                  console.log('help');
                }}
                error
                size="sm"
              />
            </View>
          </View>

          {/* Description */}

          <View className="items-center justify-center py-5 border-b-2 border-gray-200">
            <Text className="my-1 text-lg font-semibold text-secondaryBlack">
              Completed
            </Text>
            <Text className="text-sm text-primaryGrey">
              You have successfully completed the task
            </Text>
            <Text className="mt-1 text-sm text-primaryGrey">
              Thank you for your service!
            </Text>
            <View className="mt-2">
              <StarRating
                starSize={25}
                maxStars={5}
                emptyStar={'star-o'}
                disabled={true}
                rating={review ? review.rate : 0}
                fullStarColor="orange"
                starStyle={{marginHorizontal: 5}}
              />
            </View>
          </View>

          {/* Reviews */}
          <View className="border-b-2 border-gray-200 ">
            <View className="flex-row">
              <View className="basis-1/12">
                {/* <MaterialCommunityIcons
                  name="star"
                  size={20}
                  style={{
                    color: Colors.SecondaryBlue,
                    alignContent: 'center',
                  }}
                /> */}
              </View>
              <View className="justify-center pl-2 basis-11/12">
                <Text className="text-base font-semibold text-secondaryBlack">
                  Reviews
                </Text>
                <Text className="mt-1 text-sm text-primaryGrey">
                  {review ? review.comment : 'No reviews yet'}
                </Text>
              </View>
            </View>
          </View>

          {/* Booking Details */}

          <View className="pb-5 mt-5 mb-1 border-b-2 border-gray-200">
            <View className="flex-row ">
              <View className="items-center px-1 basis-1/12">
                <AntDesign
                  name="filetext1"
                  size={20}
                  style={{
                    color: Colors.SecondaryBlue,
                    alignContent: 'center',
                  }}
                />
              </View>

              <View className="justify-center pl-2 text-left basis-11/12">
                <Text className="text-base font-semibold text-secondaryBlack">
                  Booking details
                </Text>
                {/* <Text className="mt-2 text-sm font-medium text-primaryGrey">
                  {booking.taskerID.serviceCategory},{' '}
                  {booking.taskerID.subServiceCategory}
                </Text> */}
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
                  style={{color: Colors.SecondaryBlue, alignContent: 'center'}}
                />
              </View>
              <View className="justify-center pl-2 text-left basis-11/12">
                <Text className="text-sm text-primaryGrey">
                  {booking.clientAddress !== undefined
                    ? booking.clientAddress
                    : 'No address added'}
                </Text>
              </View>
            </View>

            {/* Sheduled time and date */}
            <View className="flex-row items-center mt-2 ">
              <View className="items-center px-1 basis-1/12">
                <AntDesign
                  name="clockcircleo"
                  size={18}
                  style={{
                    color: Colors.SecondaryBlue,
                    alignContent: 'center',
                  }}
                />
              </View>

              <View className="pl-2 text-left basis-11/12">
                <Text className="text-sm text-primaryGrey">
                  {booking.timeSlot}, {booking.scheduledDate}
                </Text>
              </View>
            </View>
          </View>

          {/* Client Details Label */}

          <View className="flex-row py-4 border-b-2 border-gray-200">
            <View className="items-center justify-center p-2 basis-1/6">
              {/* client profile photo  */}
              {booking.clientID.profilePic ? (
                <Image
                  source={{uri: booking.clientID.profilePic}}
                  style={{
                    width: '100%',
                    height: 'auto',
                    aspectRatio: 1,
                    borderRadius: 40,
                  }}
                />
              ) : (
                <Image
                  source={require('../../assets/app-images/emptyProfile.jpg')}
                  style={{width: 80, height: 80, borderRadius: 40}}
                />
              )}
            </View>

            <View className="justify-center text-left basis-3/6">
              <Text className="text-sm  mb-[5px] text-SecondaryGrey ">
                {' '}
                {booking.clientID.firstName} {booking.clientID.lastName}
              </Text>

              {/* Client home town */}
              {/* Client HomeTown */}
              <Text className="text-sm">
                <AntDesign
                  name="enviromento"
                  size={14}
                  style={{
                    width: 18,
                    height: 18,
                    color: Colors.SecondaryGreen,
                    alignContent: 'center',
                  }}
                />
                <Text className="text-sm font-medium text-primaryGrey">
                  {' '}
                  {getMasterDataValue(booking.clientID.homeTown)}{' '}
                </Text>
              </Text>
            </View>

            {/* Contact icons */}
            <View className="flex flex-row-reverse items-center basis-2/6">
              <TouchableOpacity
                className="m-2 "
                onPress={() => {
                  let phone = String(booking.clientID.phone);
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
                    phone: booking.clientID.phone,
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
                  style={{
                    color: Colors.SecondaryBlue,
                    alignContent: 'center',
                  }}
                />
              </View>

              <View className="justify-center pl-2 text-left basis-11/12">
                {/* Price Details label  and invoice button*/}

                <View className="flex-row items-center justify-between mb-1">
                  <Text className="text-base font-semibold text-secondaryBlack">
                    Price details
                  </Text>
                  <View className="">
                    <Button
                      title={t('Invoice')}
                      onPress={() => {
                        if (booking.invoiceID) {
                          navigation.navigate('BookingInvoice', {
                            bookingStatus: booking.status,
                            booking_id: booking._id,
                            customer_id: booking.clientID._id,
                            invoice_id: booking.invoiceID._id,
                          });
                        } else {
                          navigation.navigate('BookingInvoice', {
                            bookingStatus: booking.status,
                            booking_id: booking._id,
                            customer_id: booking.clientID._id,
                            invoice_id: '',
                          });
                        }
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
                        Subtotal
                      </Text>
                      <Text className="text-sm font-medium text-primaryGrey">
                        {booking.invoiceID.subTotalPrice}
                      </Text>
                    </View>

                    {/* service fee */}
                    <View className="flex-row justify-between mt-2">
                      <Text className="text-sm font-medium text-primaryGrey">
                        Service fee
                      </Text>
                      <Text className="text-sm font-medium text-primaryGrey">
                        {booking.invoiceID.serviceFee}
                      </Text>
                    </View>

                    {/* promo discount */}
                    <View className="flex-row justify-between mt-2">
                      <Text className="text-sm font-medium text-primaryGrey">
                        Promo
                      </Text>
                      <Text className="text-sm font-medium text-primaryGrey">
                        -{booking.invoiceID.promoDiscount}
                      </Text>
                    </View>

                    {/* Total */}
                    <View className="flex-row justify-between mt-2">
                      <Text className="text-sm font-semibold text-primaryGrey">
                        Total
                      </Text>
                      <Text className="text-sm font-medium text-primaryGrey">
                        {booking.invoiceID.totalPrice}
                      </Text>
                    </View>
                  </View>
                ) : (
                  <View>
                    <Text className="text-sm font-medium text-primaryGrey">
                      Invoice not sent yet
                    </Text>
                  </View>
                )}
              </View>
            </View>
          </View>
          <View className="flex-row pb-3 m-2 border-b-2 border-gray-200">
            <View className=" basis-1/12" />
            <View className="flex-row justify-between pl-2 mt-2 basis-11/12">
              <Text className="text-sm font-medium text-primaryGrey">
                Pay with
              </Text>
              <Text className="text-sm font-medium text-primaryGrey">
                {booking.paymentMethod}
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>
    );
  }
};
