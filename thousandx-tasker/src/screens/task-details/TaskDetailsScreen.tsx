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

// interface ButtonProps {
//   primary?: boolean;
//   white?: boolean;
//   error?: boolean;
//   secondary?: boolean;
//   default?: boolean;
//   secondaryTextColor?: string;
//   custom?: boolean;
//   customColor?: string;
//   customTextColor?: string;
//   size?: 'sm' | 'md' | 'lg'; // assuming size is part of the props
//   title: string;
//   onPress: () => void;
// }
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
//         Quantity: string;
//         unitPrice: string;
//         totalPrice: string;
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

export const TaskDetailsScreen: Screen<'TaskDetails'> = ({route}) => {
  const {t} = useTranslation();
  const navigation = useNav();
  const connection = useConnection();
  const user = useUser();
  const {getMasterDataValue} = useMasterData();
  const [task, setTask] = useState<any>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loading, setLoading] = useState(false);
  const [cancelLoading, setCancelLoading] = useState(false);

  //fetch Data From MongoDB
  useFocusEffect(
    useCallback(() => {
      const fetchData = async () => {
        setIsLoading(true);
        try {
          const res = await connection.get(
            `bookings/tasker/${route.params.taskId}`,
          );
          setTask(res.data);
          setIsLoading(false);
        } catch (error) {
          console.log('Error', error);
          Alert.alert('Error', 'something went wrong');
        }
        // finally {
        //   setLoading(false);
        // }
      };
      fetchData();
    }, [connection, route.params.taskId]),
  );

  //Accept booking function
  const acceptTask = async () => {
    setLoading(true);
    try {
      const updatedTask = await connection.patch(
        `bookings/update/${route.params.taskId}`,
        JSON.stringify({
          isAccepted: true,
        }),
      );
      setTask(updatedTask.data);
      setLoading(false);
      Alert.alert('Success', 'booking accepted successfully');
      navigation.goBack();
    } catch (e) {
      Alert.alert('Try again', 'something went wrong');
      return;
    } finally {
      setLoading(false);
      const msg =
        user.firstName +
        ' ' +
        user.lastName +
        ' ' +
        'has accepted your booking on' +
        ' ' +
        task.scheduledDate;
      sendNotification(msg);
    }
  };

  //cancell booking function
  const cancelTask = async () => {
    setCancelLoading(true);
    try {
      await connection.patch(
        `bookings/update/${route.params.taskId}`,
        JSON.stringify({
          status: 'cancelled',
        }),
      );
      Alert.alert('Success', 'booking cancelled successfully');
      //navigation.goBack();
    } catch (e) {
      Alert.alert('Failed', 'booking cancellation failed');
      return;
    } finally {
      setCancelLoading(false);
      const msg =
        'Your booking with' +
        ' ' +
        user.firstName +
        ' ' +
        user.lastName +
        ' ' +
        'on' +
        ' ' +
        task.scheduledDate +
        ' ' +
        'has been canceled.';
      sendNotification(msg);
    }
  };

  // Alert function before cancel booking
  const alertBeforeCancel = () => {
    Alert.alert(t('cancel ?'), t('do you want to cancel this task'), [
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
        },
      },
    ]);
  };

  //mark as completed function
  const markAsCompleted = async () => {
    if (task.invoiceID.isPaid) {
      try {
        await connection.patch(
          `bookings/update/${task._id}`,
          JSON.stringify({
            status: 'completed',
          }),
        );

        navigation.navigate('TaskCompleted');
      } catch (e) {
        Alert.alert(t('Try again'), t('booking completion failed'));
        return;
      } finally {
        await connection.patch(`tasker/job-count/${user._id}`);
        const msg =
          user.firstName +
          ' ' +
          user.lastName +
          ' ' +
          'has marked booking as completed';
        sendNotification(msg);
      }
    } else {
      const msg =
        user.firstName +
        ' ' +
        user.lastName +
        ' ' +
        'is trying complete your task. Please pay the payment first.';
      sendNotification(msg);
      Alert.alert(
        'Payment pending',
        'Reminding message has been sent to customer.Please wait until the payment is done',
      );
    }
  };

  //send notification function
  const sendNotification = async (message: string) => {
    try {
      const res3 = await connection.get(
        `notification/fcm-token/${task.clientID?._id}`,
      );
      const token = res3.data[0].tokens;
      await connection.post('notification/send/', {
        token,
        message,
      });
      await connection.post(
        'notification/notification-client/',
        JSON.stringify({clientID: task.clientID?._id, notification: message}),
      );
    } catch (e) {
      console.log('Error ', e);
    }
  };

  //loading view when data set loading
  if (isLoading) {
    return (
      <View className="items-center justify-center flex-1 bg-white">
        <ActivityIndicator size="large" color={Colors.PrimaryBlue} />
        <Text className="mt-2 text-primaryBlue">{t('Loading...')}</Text>
      </View>
    );
  } else {
    return (
      <>
        <ScrollView
          showsVerticalScrollIndicator={false}
          showsHorizontalScrollIndicator={false}
          className="flex-1 bg-primaryWhite">
          {/* Booking id label */}
          {task.quotation_id?.status === 'Rejected' ? (
            <View className="bg-red-100 w-100%  p-3  justify-start items-center rounded-b-lg">
              <View className="flex-row items-center">
                <Ionicons
                  name="alert-circle-outline"
                  size={25}
                  color={Colors.SecondaryRed}
                />
                <Text className="ml-2 font-medium text-SecondaryGrey">
                  {t('Quotation was rejected by')} {task.clientID.firstName}
                </Text>
              </View>
            </View>
          ) : null}
          <View className="flex-1 px-5 pt-4">
            <View className="">
              <Text className="text-[13px] font-semibold text-center text-SecondaryGreen  my-1">
                {t('Booking id:')} {task.bookingID}
              </Text>
              <View className="absolute right-0">
                {task.isAccepted ? (
                  <Button
                    title={t('cancel')}
                    onPress={alertBeforeCancel}
                    size="sm"
                    error
                    loading={cancelLoading}
                  />
                ) : (
                  <View />
                )}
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
                {task.taskerID.serviceCategory},{' '}
                {task.taskerID.subServiceCategory}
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

            {/* Client Detail Label */}

            <View className="flex-row py-4 border-b-2 border-gray-200">
              <View className="items-center justify-center p-2 basis-1/6">
                {/* tasker profile photo  */}
                {task.clientID?.profilePic ? (
                  <Image
                    source={{uri: task.clientID?.profilePic}}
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
                        `${task.clientID.firstName}` +
                        ' ' +
                        ` ${
                          task.clientID.lastName
                            ? `${task.clientID.lastName}`
                            : ''
                        }`,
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
                              bookingStatus: task.status,
                              booking_id: task._id,
                              quotation_id: task.quotation_id._id,
                              client_id: task.clientID._id,
                            });
                          } else {
                            navigation.navigate('QuotationFormScreen', {
                              bookingStatus: task.status,
                              booking_id: task._id,
                              client_id: task.clientID._id,
                            });
                          }
                        }}
                        size="sm"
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
                          {task.invoiceID?.SubTotalPrice}
                        </Text>
                      </View>

                      {/* service fee */}
                      <View className="flex-row justify-between mt-2">
                        <Text className="text-sm font-medium text-primaryGrey">
                          {t('Service fee')}
                        </Text>
                        <Text className="text-sm font-medium text-primaryGrey">
                          {task.invoiceID?.ServiceFee}
                        </Text>
                      </View>

                      {/* promo discount */}
                      <View className="flex-row justify-between mt-2">
                        <Text className="text-sm font-medium text-primaryGrey">
                          {t('Promo')}
                        </Text>
                        <Text className="text-sm font-medium text-primaryGrey">
                          {task.invoiceID?.promoDiscount}
                        </Text>
                      </View>

                      {/* Total */}
                      <View className="flex-row justify-between mt-2">
                        <Text className="text-sm font-semibold text-primaryGrey">
                          {t('Total')}
                        </Text>
                        <Text className="text-sm font-medium text-primaryGrey">
                          {task.invoiceID?.TotalPrice}
                        </Text>
                      </View>
                    </View>
                  ) : null}

                  {task.quotation_id && !task.invoiceID ? (
                    <View>
                      {/* Sub total */}
                      <View className="flex-row justify-between mt-2">
                        <Text className="text-sm font-medium text-primaryGrey">
                          {t('Subtotal')}
                        </Text>
                        <Text className="text-sm font-medium text-primaryGrey">
                          {task.quotation_id?.SubTotalPrice}
                        </Text>
                      </View>

                      {/* service fee */}
                      <View className="flex-row justify-between mt-2">
                        <Text className="text-sm font-medium text-primaryGrey">
                          {t('Service fee')}
                        </Text>
                        <Text className="text-sm font-medium text-primaryGrey">
                          {task.quotation_id?.ServiceFee}
                        </Text>
                      </View>

                      {/* promo discount */}
                      <View className="flex-row justify-between mt-2">
                        <Text className="text-sm font-medium text-primaryGrey">
                          {t('Promo')}
                        </Text>
                        <Text className="text-sm font-medium text-primaryGrey">
                          {task.quotation_id?.promoDiscount}
                        </Text>
                      </View>

                      {/* Total */}
                      <View className="flex-row justify-between mt-2">
                        <Text className="text-sm font-semibold text-primaryGrey">
                          {t('Total')}
                        </Text>
                        <Text className="text-sm font-medium text-primaryGrey">
                          {task.quotation_id?.TotalPrice}
                        </Text>
                      </View>
                    </View>
                  ) : null}
                  {!task.quotation_id && !task.invoiceID ? (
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
              {task.invoiceID?.isPaid ? (
                <View className="flex-row justify-between pl-2 mt-2 basis-11/12">
                  <Text className="text-sm font-medium text-primaryGrey">
                    {t('Paid with')}
                  </Text>
                  <Text className="text-sm font-medium text-primaryGrey">
                    {task.invoiceID?.paymentMethod}
                  </Text>
                </View>
              ) : (
                <View className="flex-row justify-between pl-2 mt-2 basis-11/12">
                  <Text className="text-sm font-medium text-primaryGrey">
                    {t('Pay with')}
                  </Text>
                  <Text className="text-sm font-medium text-primaryGrey">
                    {task.paymentMethod}
                  </Text>
                </View>
              )}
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
        <View className="px-2 py-3 bg-primaryWhite">
          {task.isAccepted ? (
            <View className="mt-2">
              {task.invoiceID ? (
                <Button
                  title={t('Task Completed')}
                  onPress={() => {
                    markAsCompleted();
                  }}
                />
              ) : (
                <Button
                  title={t('Send Invoice')}
                  secondary
                  onPress={() => {
                    if (task.quotation_id?.status === 'Accepted') {
                      navigation.navigate('CreateInvoice', {
                        bookingStatus: task.status,
                        booking_id: task._id,
                        client_id: task.clientID._id,
                        tasker_id: task.taskerID,
                        quotation_id: task.quotation_id._id,
                      });
                    } else {
                      Alert.alert(t('Sorry'), t('Quotation not accepted yet'));
                    }
                  }}
                  // disabled={task.quotation_id.status === 'pending' ? false : true}
                />
              )}
            </View>
          ) : (
            <View className="w-full mt-5">
              <Button
                title={t('Accept Booking')}
                secondary
                onPress={() => {
                  acceptTask();
                }}
                loading={loading}
              />
            </View>
          )}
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
