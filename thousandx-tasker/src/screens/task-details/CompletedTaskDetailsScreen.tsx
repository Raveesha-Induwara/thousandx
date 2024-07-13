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
import {useConnection} from '@sezenta/react-native-connection';
import {Button} from '../../components/rneui';
import {useTranslation} from 'react-i18next';
import {useMasterData} from '../../common/MasterData';
import StarRating from 'react-native-star-rating';

// interface task {
//   _id: string;
//   bookingID: string;
//   invoiceID: {
//     _id: string;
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
//         Quantity: number;
//         unitPrice: number;
//         totalPrice: number;
//       },
//     ];
//   };
//   taskerID: string;
//   clientID: {
//     _id: string;
//     phone: string;
//     status: string;
//     address: [string];
//     district: string;
//     homeTown: string;
//     profilePic: string;
//     email: string;
//     firstName: string;
//     lastName: string;
//   };
//   jobDescription: string;
//   scheduledDate: string;
//   timeSlot: string;
//   clientAddress: string;
//   status: string;
//   paymentMethod: string;
//   isAccepted: boolean;
// }

interface review {
  comment: string;
  rate: number;
}

export const CompletedTaskDetailsScreen: Screen<'CompletedTaskDetails'> = ({
  route,
}) => {
  const {t} = useTranslation();
  const navigation = useNav();
  const connection = useConnection();
  const {getMasterDataValue} = useMasterData();
  const [task, setTask] = useState<any>([]);
  const [review, setReview] = useState<Array<review>>([]);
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
          setTask(res.data);
          const feedback = await connection.get(`reviews/booking/${task._id}`);
          setReview(feedback.data);
          setTimeout(() => setLoading(false), 2000);
        } catch (error) {
          console.log('Error', error);
          Alert.alert(t('Error'), t('something went wrong!'));
        }
      };
      fetchData();
    }, [connection, route.params.taskId, task._id, t]),
  );

  //console.log('--------------', review);

  //cancell booking function
  // const cancelTask = async () => {
  //   try {
  //     await connection.patch(`bookings/${route.params.taskId}`, {
  //       status: 'cancelled',
  //     });
  //   } catch (e) {
  //     console.log('Error', e);
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  // Alert function before cancel booking
  // const alertBeforeCancel = () => {
  //   Alert.alert(t('cancell ?'), t('do you want to cancell this booking'), [
  //     {
  //       text: t('No'),
  //       onPress: () => {
  //         console.log('No');
  //       },
  //     },
  //     {
  //       text: t('Yes'),
  //       onPress: () => {
  //         cancelTask();
  //         navigation.goBack();
  //       },
  //     },
  //   ]);
  // };

  //loading view when data set loading
  if (isLoading) {
    return (
      <View className="items-center justify-center flex-1 bg-white">
        <ActivityIndicator size="large" color={Colors.PrimaryBlue} />
        <Text className="mt-2 text-center text-primaryBlue">
          {t('Loading...')}
        </Text>
      </View>
    );
  }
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
              {t('Task id:')} {task.bookingID}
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
              {t('Completed')}
            </Text>
            <Text className="text-sm text-primaryGrey">
              {t('You have successfully completed the task')}
            </Text>
            <Text className="mt-1 text-sm text-primaryGrey">
              {t('Thank you for your service!')}
            </Text>
            <View className="mt-2">
              <StarRating
                starSize={25}
                maxStars={5}
                emptyStar={'star-o'}
                disabled={true}
                rating={review.length > 0 ? review[0].rate : 0}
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
                  {t('Reviews')}
                </Text>
                <Text className="mt-1 text-sm text-primaryGrey">
                  {review.length > 0 ? review[0].comment : 'No reviews yet'}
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
                  color={Colors.SecondaryBlue}
                />
              </View>

              <View className="justify-center pl-2 text-left basis-11/12">
                <Text className="text-base font-semibold text-secondaryBlack">
                  {t('Booking details')}
                </Text>
                {/* <Text className="mt-2 text-sm font-medium text-primaryGrey">
                  {booking.taskerID.serviceCategory},{' '}
                  {booking.taskerID.subServiceCategory}
                </Text> */}
                <Text className="mt-2 text-sm leading-6 text-justify text-primaryGrey">
                  {task.jobDescription}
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
                  {task.clientAddress !== undefined
                    ? task.clientAddress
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
                  color={Colors.SecondaryBlue}
                />
              </View>

              <View className="pl-2 text-left basis-11/12">
                <Text className="text-sm text-primaryGrey">
                  {task.timeSlot}, {task.scheduledDate}
                </Text>
              </View>
            </View>
          </View>

          {/* Client Details Label */}

          <View className="flex-row py-4 border-b-2 border-gray-200">
            <View className="items-center justify-center p-2 basis-1/6">
              {/* client profile photo  */}
              {task.clientID.profilePic ? (
                <Image
                  source={{uri: task.clientID.profilePic}}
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
              <Text className="text-sm  mb-[5px] text-SecondaryGrey ">
                {' '}
                {task.clientID.firstName} {task.clientID.lastName}
              </Text>

              {/* Client HomeTown */}
              <Text className="text-sm">
                <AntDesign
                  name="enviromento"
                  size={14}
                  color={Colors.SecondaryGreen}
                />
                <Text className="text-sm font-medium text-primaryGrey">
                  {' '}
                  {getMasterDataValue(task.clientID.homeTown)}{' '}
                </Text>
              </Text>
            </View>

            {/* Contact icons */}
            <View className="flex flex-row-reverse items-center basis-2/6">
              <TouchableOpacity
                className="m-2 "
                onPress={() => {
                  let phone = String(task.clientID.phone);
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
                    phone: task.clientID.phone,
                    name:
                      task.clientID.firstName + ' ' + task.clientID.lastName,
                    imageUrl: task.clientID.profilePic,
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
                        if (task.quotation_id) {
                          navigation.navigate('QuotationFormScreen', {
                            client_id: task.clientID._id,
                            bookingStatus: task.status,
                            booking_id: task._id,
                            quotation_id: task.quotation_id._id,
                          });
                        } else {
                          Alert.alert(t('Quotation not sent yet'));
                        }
                      }}
                      size="sm"
                      secondary
                    />
                  </View>
                </View>

                {/* Check whether the invoice was sent by tasker */}

                {task.invoiceID ? (
                  <View>
                    {/* Sub total */}
                    <View className="flex-row justify-between mt-2">
                      <Text className="text-sm font-medium text-primaryGrey">
                        {t('Subtotal')}
                      </Text>
                      <Text className="text-sm font-medium text-primaryGrey">
                        {task.invoiceID.SubTotalPrice}
                      </Text>
                    </View>

                    {/* service fee */}
                    <View className="flex-row justify-between mt-2">
                      <Text className="text-sm font-medium text-primaryGrey">
                        {t('Service fee')}
                      </Text>
                      <Text className="text-sm font-medium text-primaryGrey">
                        {task.invoiceID.ServiceFee}
                      </Text>
                    </View>

                    {/* promo discount */}
                    <View className="flex-row justify-between mt-2">
                      <Text className="text-sm font-medium text-primaryGrey">
                        {t('Promo')}
                      </Text>
                      <Text className="text-sm font-medium text-primaryGrey">
                        {task.invoiceID.promoDiscount}
                      </Text>
                    </View>

                    {/* Total */}
                    <View className="flex-row justify-between mt-2">
                      <Text className="text-sm font-semibold text-primaryGrey">
                        {t('Total')}
                      </Text>
                      <Text className="text-sm font-medium text-primaryGrey">
                        {task.invoiceID.TotalPrice}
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
              {task.invoiceID?.isPaid ? (
                <View>
                  {/* Dollar icon */}
                  <FontAwesome
                    name="check-circle-o"
                    size={22}
                    color={Colors.SecondaryGreen}
                  />
                </View>
              ) : null}
            </View>
            <View className="flex-row justify-between pl-2 mt-2 basis-11/12">
              <Text className="text-sm font-medium text-primaryGrey">
                {t('Paid with')}
              </Text>
              <Text className="text-sm font-medium text-primaryGrey">
                {task.invoiceID.paymentMethod
                  ? task.invoiceID.paymentMethod
                  : 'Not paid yet'}
              </Text>
            </View>
          </View>
          {task.invoiceID ? (
            <View className="flex-row pb-3 m-2 border-b-2 border-gray-200">
              <View className="items-center px-1 pt-1 basis-1/12" />
              <View className="flex-row items-center justify-between pl-2 mt-2 basis-11/12">
                <Text className="text-sm font-medium text-primaryGrey ">
                  {t('Invoice Sent')}
                </Text>
                <Button
                  title={t('Invoice')}
                  onPress={() => {
                    navigation.navigate('Invoice', {
                      invoice_id: task.invoiceID._id,
                    });
                  }}
                  size="sm"
                />
              </View>
            </View>
          ) : null}
        </View>
      </ScrollView>
    </>
  );
};

const styles = StyleSheet.create({
  Image: {
    borderWidth: 1,
    borderColor: 'gray',
  },
});
