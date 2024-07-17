import React from 'react';
import {ActivityIndicator, Alert, ScrollView, View} from 'react-native';
import {Screen, useNav} from '../../navigation/RootNavigation';
import {Button, Text} from '../../components/rneui';
import {useEffect, useState} from 'react';
import {useTranslation} from 'react-i18next';
import {useConnection, useUser} from '@sezenta/react-native-connection';
import {Colors} from '../../utils/Colors';
import {useStripe} from '@stripe/stripe-react-native';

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
  isPaid: boolean;
  paymentMethod: string;
  createdAt: string;
}

const OrderInvoiceScreen: Screen<'OrderInvoice'> = ({route}) => {
  const [invoice, setInvoice] = useState<Invoice | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const {t} = useTranslation();
  const connection = useConnection();
  const {initPaymentSheet, presentPaymentSheet} = useStripe();
  const user = useUser();
  const navigation = useNav();

  //Fetch Invoice Data
  useEffect(() => {
    const fetchInvoice = async () => {
      try {
        const response = await connection.get(
          `booking/invoice/invoice-id/${route.params.invoice_id}`,
        );
        setInvoice(response.data);
        setLoading(false);
      } catch (e) {
        Alert.alert(t('Try Again'), t('Failed to get invoice data'));
      }
    };
    fetchInvoice();
  }, [connection, route.params.invoice_id, t]);

  //payment function
  const onCheckout = async () => {
    const totalAmount = invoice?.TotalPrice || 0;
    //Create a payment intent
    const response = await connection.post('/payments', {
      amount: Math.floor(totalAmount * 100), // represented in the lowest denominator of the currency
    });
    console.log(response.data);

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
      console.log('Payment sheet presented successfully');
    }

    // Send payment details to database
    try {
      await connection.post(
        'payments/new-payment/',
        JSON.stringify({
          clientID: user._id,
          taskerID: '206fee20-3d30-4c0f-9d5c-df8cd4b2ab02',
          amount: Math.floor(totalAmount * 100),
        }),
      );
    } catch (error) {
      console.log(error);
    }
  };

  // Render loading indicator if data is loading, otherwise render profile details
  if (loading) {
    return (
      <View className="items-center justify-center flex-1 bg-white">
        <ActivityIndicator size="large" color={Colors.PrimaryBlue} />
        <Text className="mt-2 text-primaryBlue">{t('Loading...')}</Text>
      </View>
    );
  }
  return (
    <View className="flex-1 px-5 bg-white">
      <ScrollView
        showsVerticalScrollIndicator={false}
        showsHorizontalScrollIndicator={false}
        className="">
        <View className="m-3">
          <Text className="text-sm font-semibold text-center text-SecondaryGreen">
            {t('Invoice id :')} {invoice?.invoiceID}
          </Text>
        </View>

        {/* Main Info */}
        <View className="my-2">
          <Text className="text-sm font-semibold text-gray-400">INFO</Text>
          <View className="flex-row ml-3">
            <View className="basis-1/3">
              <Text className="my-1 text-sm font-medium text-SecondaryGrey">
                {t('booking id')}
              </Text>
              <Text className="text-sm font-medium text-SecondaryGrey">
                {t('date')}
              </Text>
            </View>
            <View className="basis-2/3">
              <Text className="my-1 text-sm font-medium text-secondaryBlack">
                {invoice?.booking_id?.bookingID}
              </Text>
              <Text className="text-sm font-medium text-secondaryBlack">
                {String(invoice?.createdAt).split('T')[0]}
              </Text>
            </View>
          </View>
        </View>

        {/* Tasker Info */}
        <View className="my-2">
          <Text className="text-sm font-semibold text-gray-400">FROM</Text>
          <View className="ml-3">
            <Text className="my-1 text-sm font-medium text-secondaryBlackS">
              {invoice?.tasker_id?.firstName} {invoice?.tasker_id?.lastName}
            </Text>
            <Text className="text-sm font-medium text-secondaryBlack">
              {invoice?.tasker_id?.phone}
            </Text>
            {invoice?.tasker_id?.address ? (
              <Text className="text-sm text-SecondaryGrey">
                {invoice?.tasker_id.address}
              </Text>
            ) : null}
          </View>
        </View>

        {/* Client info */}
        <View className="mt-3 mb-5">
          <Text className="text-sm font-semibold text-gray-400">TO</Text>
          <View className="ml-3">
            <Text className="my-1 text-sm font-medium text-secondaryBlack">
              {invoice?.client_id?.firstName} {invoice?.client_id?.lastName}
            </Text>
            <Text className="text-sm font-medium text-secondaryBlack">
              {invoice?.client_id?.phone}
            </Text>
            {invoice?.client_id?.address ? (
              <Text className="my-1 text-sm font-medium text-secondaryBlack">
                {invoice?.client_id.address}
              </Text>
            ) : null}
          </View>
        </View>

        {/* Item List */}
        <View className="px-1 py-3 mb-5 rounded-md bg-primaryLightGrey">
          <View className="flex-row items-center justify-around pb-1 mb-3 border-b-2 border-gray-200">
            <Text className="font-medium text-primaryGrey text">
              {t('Item Name')}
            </Text>
            <Text className="font-medium text-primaryGrey ">
              {t('Quantity')}
            </Text>
            <Text className="font-medium text-primaryGrey ">
              {t('Unit Price(Rs)')}
            </Text>
          </View>
          {invoice?.items.map((item, index) => (
            <View
              key={index}
              className="flex-row items-center justify-around my-1">
              <View className="items-center justify-center basis-1/3">
                <Text className="text-sm text-black">{item.itemName}</Text>
              </View>
              <View className="items-center justify-center basis-1/3">
                <Text className="text-sm text-black">{item.quantity}</Text>
              </View>
              <View className="items-center justify-center basis-1/3">
                <Text className="text-sm text-black">{item.unitPrice}</Text>
              </View>
            </View>
          ))}
        </View>
        {/* Summary Details */}
        <View className="items-center justify-center p-2 mb-10 rounded-md bg-primaryLightGrey">
          {/* Sub total */}
          <View className="flex-row justify-between w-full mt-2">
            <Text className="text-base font-medium text-primaryGrey">
              {t('Subtotal')}
            </Text>
            <Text className="text-base font-medium ">
              {invoice?.SubTotalPrice}
            </Text>
          </View>

          {/* service fee */}
          <View className="flex-row justify-between w-full mt-2">
            <Text className="text-base font-medium text-primaryGrey">
              {t('Service fee')}
            </Text>
            <Text className="text-base font-medium ">
              {invoice?.ServiceFee}
            </Text>
          </View>

          {/* promo discount */}
          <View className="flex-row justify-between w-full mt-2">
            <Text className="text-base font-medium text-primaryGrey">
              {t('Promo')}
            </Text>
            <Text className="text-base font-medium ">
              {invoice?.promoDiscount}
            </Text>
          </View>

          {/* Total */}
          <View className="flex-row justify-between w-full mt-2 mb-2">
            <Text className="text-base font-medium text-primaryGrey ">
              {t('Total')}
            </Text>

            <Text className="text-base font-semibold text-SecondaryGreen">
              {t('Rs')} {invoice?.TotalPrice}
            </Text>
          </View>
        </View>
      </ScrollView>
      <View className="mb-4">
        {!invoice?.isPaid  ? (
          <Button
            title={t('Proceed to Payment')}
            className="mt-5"
            secondary
            onPress={() => {
              navigation.navigate('PaymentMethod', {
                booking_id: invoice?.booking_id?._id,
                invoice_id: invoice?._id,
                taskerID: invoice?.tasker_id?._id || '',
              });
            }}
          />
        ) : null}
      </View>
    </View>
  );
};

export default OrderInvoiceScreen;
