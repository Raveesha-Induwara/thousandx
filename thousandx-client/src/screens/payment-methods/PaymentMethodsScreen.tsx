import {Screen, useNav} from '../../navigation/RootNavigation';
import {
  ActivityIndicator,
  Alert,
  Dimensions,
  StatusBar,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import {Text, Button, ScrollView} from '../../components/rneui';
import React, {useCallback, useEffect, useState} from 'react';
import {useTranslation} from 'react-i18next';
import {Colors} from '../../utils/Colors';
import Icon from 'react-native-vector-icons/FontAwesome6';
import classNames from 'classnames';
import {useConnection, useUser} from '@sezenta/react-native-connection';
import {
  initPaymentSheet,
  presentPaymentSheet,
} from '@stripe/stripe-react-native';
import {useNavigation} from '@react-navigation/native';

// Get screen dimension
const screenWidth = Dimensions.get('window').width;
const screenHeight = Dimensions.get('window').height;

// RPW and RPH are functions to set responsive width and height
const RPW = (percentage: number) => {
  return (percentage / 100) * screenWidth;
};
const RPH = (percentage: number) => {
  return (percentage / 100) * screenHeight;
};

interface Invoice {
  _id: string;
  invoiceID: string;
  quotationID: string;
  booking_id?: {
    _id: string;
    bookingID: string;
    clientID: string;
    taskerID: string;
    jobDescription: string;
    scheduledDate: string;
    timeSlot: string;
    status: string;
    paymentMethod: string;
    isAccepted: boolean;
    quotationID: string;
    invoiceID: string;
  };
  client_id?: {
    _id: string;
    phone: string;
    email: string;
    address: string;
    status: string;
    district: string;
    homeTown: string;
    firstName: string;
    lastName: string;
    profilePic: string;
    dob: Date;
  };
  tasker_id?: {
    _id: string;
    phone: string;
    status: string;
    firstName: string;
    lastName: string;
    district: string;
    address: string;
    homeTown: string;
    completeJobs: number;
    averageRate: number;
    profilePic: string;
    NIC: string;
    email: string;
    serviceType: string;
    serviceCategory: string;
    subServiceCategory: string;
    serviceCharge: string;
    description: string;
    noOfReviews: number;
    businessRegNo: string;
  };
  SubTotalPrice: number;
  ServiceFee: number;
  promoDiscount: number;
  items: [{itemName: string; quantity: number; unitPrice: number}];
  TotalPrice: number;
  createdAt: string;
}

export const PaymentMethodScreen: Screen<'PaymentMethod'> = ({route}) => {
  const {taskerID, booking_id, invoice_id} = route.params;
  const connection = useConnection();
  const navigation = useNav();
  const user = useUser();
  const directNavigation = useNavigation();
  const {t} = useTranslation();
  const [selectedRadio, setSelectedRadio] = useState(0);
  const [showSelectedOptionView, setShowSelectedOptionView] = useState(false);
  const [selectedPaymentMethodInfo, setSelectedPaymentMethodInfo] = useState(
    'Credit card/Debit card',
  );
  const paymentMethodInfo = [t('Credit card/Debit card'), t('Cash Payment')];
  const [invoice, setInvoice] = useState<Invoice | null>(null);
  const [btnLoading, setBtnLoading] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const toggleView = () => {
    setShowSelectedOptionView(!showSelectedOptionView);
  };

  if (invoice_id) {
    //Fetch Invoice Data
    useEffect(() => {
      const fetchInvoice = async () => {
        try {
          const response = await connection.get(
            `booking/invoice/invoice-id/${invoice_id}`,
          );
          setInvoice(response.data);
          setLoading(false);
        } catch (e) {
          Alert.alert(t('Try Again'), t('Failed to get invoice data'));
        }
      };
      fetchInvoice();
    }, [connection, invoice_id, t]);
  }

  //payment function
  const onCheckout = async () => {
    const totalAmount = invoice?.TotalPrice || 0;
    //Create a payment intent
    const response = await connection.post('/payments', {
      amount: Math.floor(totalAmount * 100), // represented in the lowest denominator of the currency
    });
    //console.log(response.data);

    //Initialize the payment sheet
    const initResponse = await initPaymentSheet({
      merchantDisplayName: 'notJust.dev',
      paymentIntentClientSecret: response.data.paymentIntent,
    });

    if (initResponse.error) {
      console.log(initResponse.error);
      return;
    } else {
      console.log('successful init');
    }

    // Present the payment sheet
    const paymentResponse = await presentPaymentSheet();

    if (paymentResponse.error) {
      console.log('payment response error', paymentResponse.error.message);
    } else {
      // Send payment details to database
      markPaymentCompleted();
      //send notification
      const msg =
        user.firstName +
        ' ' +
        user.lastName +
        ' ' +
        'has made a payment for the service';
      sendNotification(msg);
      console.log('Payment sheet presented successfully');
    }
  };
  //mark payment for booking as completed
  const markPaymentCompleted = async () => {
    setBtnLoading(true);
    try {
      // Send payment details to database
      await connection.post(
        'payments/new-payment/',
        JSON.stringify({
          booking_id: booking_id,
          invoice_id: invoice_id,
          paymentMethod: selectedPaymentMethodInfo,
          amount: invoice?.TotalPrice,
        }),
      );
      //update invoice
      await connection.patch(`booking/invoice/update/${invoice_id}`, {
        isPaid: true,
        paymentMethod: selectedPaymentMethodInfo,
      });
      navigation.pop(2);
    } catch (error) {
      console.log('Marking payment as completed failed', error);
    } finally {
      setBtnLoading(false);
    }
  };
  const submit = useCallback(async () => {
    try {
      //console.log('payment method ', selectedPaymentMethodInfo);
      navigation.navigate('Scheduling', {
        taskerID: taskerID,
        paymentMethod: selectedPaymentMethodInfo,
      });
    } catch (error) {
      console.log(error);
    }
  }, [selectedPaymentMethodInfo, navigation, taskerID]);

  //send notification function
  const sendNotification = async (message: string) => {
    try {
      const res3 = await connection.get(`notification/fcm-token/${taskerID}`);
      const token = res3.data[0].tokens;
      await connection.post('notification/send/', {
        token,
        message,
      });
      await connection.post(
        'notification/notification-tasker/',
        JSON.stringify({
          taskerID: taskerID,
          notification: message,
        }),
      );
    } catch (e) {
      console.log('Error ', e);
    }
  };

  if (loading) {
    return (
      <View className="items-center justify-center flex-1 bg-white">
        <ActivityIndicator size="large" color={Colors.PrimaryBlue} />
        <Text className="mt-2 text-primaryBlue">{t('Loading...')}</Text>
      </View>
    );
  }

  return (
    <>
      <ScrollView
        className="flex-1 bg-white"
        showsHorizontalScrollIndicator={false}
        showsVerticalScrollIndicator={false}>
        {/* <StatusBar
          backgroundColor={Colors.PrimaryWhite}
          barStyle={'dark-content'}
        /> */}
        <View className="pb-5" style={{marginHorizontal: RPW(6)}}>
          <View>
            <View className="flex-row items-center my-10 space-x-5">
              <Text className="text-base font-semibold text-primaryGrey">
                {t('Choose payment method')}
              </Text>
            </View>

            <View>
              {/* Mapping through data to render radio buttons */}
              {paymentMethodInfo.map((item, index) => (
                <TouchableOpacity
                  className={classNames('px-3 mb-8 border border-primaryGrey', {
                    'border-secondaryBlue': selectedRadio === index,
                  })}
                  key={index}
                  onPress={() => {
                    setSelectedRadio(index);
                    setSelectedPaymentMethodInfo(paymentMethodInfo[index]); // select the payment method
                    toggleView();
                  }}>
                  <View className="flex flex-row items-center justify-between my-3">
                    <View className="flex-row space-x-4 ">
                      {/* Radio button view */}
                      <View
                        className={classNames(
                          'w-6 h-6 border-2 border-primaryGrey rounded-full items-center justify-center',
                          {'border-secondaryBlue': selectedRadio === index},
                        )}>
                        <View
                          className={classNames('w-4 h-4 rounded-full', {
                            'bg-secondaryBlue': selectedRadio === index,
                          })}
                        />
                      </View>
                      <Text
                        className={classNames('text-base text-primaryGrey', {
                          'text-secondaryBlue': selectedRadio === index,
                        })}>
                        {item}
                      </Text>
                    </View>

                    <Icon
                      name={index === 0 ? 'credit-card' : 'sack-dollar'}
                      size={25}
                      color={
                        selectedRadio === index
                          ? Colors.SecondaryBlue
                          : Colors.PrimaryGrey
                      }
                    />
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Amount summary */}

          {invoice_id && invoice ? (
            <View>
              {/* Sub total */}
              <View className="flex-row justify-between mt-2">
                <Text className="text-sm font-medium text-primaryGrey">
                  {t('Subtotal')}
                </Text>
                <Text className="text-sm font-medium text-primaryGrey">
                  {invoice?.SubTotalPrice}
                </Text>
              </View>

              {/* service fee */}
              <View className="flex-row justify-between mt-2">
                <Text className="text-sm font-medium text-primaryGrey">
                  {t('Service fee')}
                </Text>
                <Text className="text-sm font-medium text-primaryGrey">
                  {invoice?.ServiceFee}
                </Text>
              </View>

              {/* promo discount */}
              <View className="flex-row justify-between mt-2">
                <Text className="text-sm font-medium text-primaryGrey">
                  {t('Promo')}
                </Text>
                <Text className="text-sm font-medium text-primaryGrey">
                  {invoice?.promoDiscount}
                </Text>
              </View>

              {/* Total */}
              <View className="flex-row justify-between mt-2">
                <Text className="text-sm font-semibold text-primaryGrey">
                  {t('Total')}
                </Text>
                <Text className="text-sm font-medium text-primaryGrey">
                  {invoice?.TotalPrice}
                </Text>
              </View>
            </View>
          ) : null}
        </View>
      </ScrollView>
      {/*  button */}
      <View className="px-2 py-3 bg-primaryWhite">
        {invoice_id ? (
          <Button
            loading={btnLoading}
            title={t('Complete Payment')}
            secondary
            onPress={() => {
              if (selectedPaymentMethodInfo === 'Credit card/Debit card') {
                onCheckout();
              } else {
                markPaymentCompleted();
                console.log('Cash Payment successful');
              }
              setBtnLoading(false);
            }}
          />
        ) : (
          <Button
            loading={btnLoading}
            title={t('Confirm')}
            secondary
            onPress={() => {
              submit();
              setBtnLoading(false);
            }}
          />
        )}
      </View>
    </>
  );
};
