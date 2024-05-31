import {View, ActivityIndicator, Alert} from 'react-native';
import {Text} from '../../components/rneui';
import React, {useCallback, useState} from 'react';
import {Screen} from '../../navigation/RootNavigation';
import {Button, ScrollView} from '../../components/rneui';
import {Colors} from '../../utils/Colors';
import {useFocusEffect} from '@react-navigation/native';
import {useConnection} from '@sezenta/react-native-connection';
import {useTranslation} from 'react-i18next';
import RNHTMLtoPDF from 'react-native-html-to-pdf';

const invoiceInit = {
  invoiceID: null,
  bookingID: {
    _id: null,
    bookingID: null,
    invoiceID: null,
    taskerID: null,
    customerID: null,
    status: null,
    jobDescription: null,
    scheduledDate: null,
    timeSlot: null,
    clientAddress: null,
    paymentMethod: null,
    isAccepted: null,
  },
  taskerID: {
    _id: null,
    phone: null,
    firstName: null,
    lastName: null,
    district: null,
    homeTown: null,
    profilePic: null,
    serviceType: null,
    subServiceCategory: null,
    serviceCategory: null,
    hourlyRate: null,
    description: null,
    noOfReviews: null,
    rating: null,
    NIC: null,
    email: null,
    dob: null,
    address: null,
  },
  customerID: {
    _id: null,
    phone: null,
    status: null,
    firstName: null,
    lastName: null,
    district: null,
    homeTown: null,
    profilePic: null,
    email: null,
    address: null,
    dob: null,
  },
  promoDiscount: null,
  serviceFee: null,
  subTotalPrice: null,
  totalPrice: null,
  items: [
    {
      itemName: null,
      Quantity: null,
      unitPrice: null,
    },
  ],
  createdAt: null,
  updatedAt: null,
};

const OrderInvoiceScreen: Screen<'OrderInvoice'> = ({route}) => {
  const [invoice, setInvoice] = useState(invoiceInit);
  const [isLoading, setLoading] = useState(true);
  const connection = useConnection();
  const {t} = useTranslation();

  //create pdf
  
  const createPDF = async () => {
    let options = {
      html: '<h1>PDF TEST</h1>',
      fileName: 'test',
      directory: 'Documents',
    };

    let file = await RNHTMLtoPDF.convert(options)
    // console.log(file.filePath);
    Alert.alert('PDF Created', file.filePath);
  }

  //calculate item total
  const calculateItemTotal = (item: any) => {
    const unitPrice = parseFloat(item.unitPrice);
    const quantity = parseInt(item.Quantity, 10);
    const total = unitPrice * quantity;
    return total;
  };

  //fetch Data From MongoDB
  useFocusEffect(
    useCallback(() => {
      const fetchData = async () => {
        setLoading(true);
        try {
          console.log(route.params.invoiceId);
          const res = await connection.get(
            `booking/invoice/${route.params.invoiceId}`,
          );
          setInvoice(res.data);
        } catch (error) {
          console.log('Error', error);
        } finally {
          setLoading(false);
        }
      };
      fetchData();
    }, [connection, route.params.invoiceId]),
  );

  if (isLoading) {
    return (
      <View className="justify-center flex-1 bg-primaryWhite">
        <ActivityIndicator size={'large'} color={Colors.PrimaryBlue} />
      </View>
    );
  } else {
    return (
      <ScrollView className="flex-1 px-5 pt-2 bg-primaryWhite">
        <View className="flex-row justify-center my-2">
          <Text className="text-sm font-semibold text-SecondaryGreen">
            {'Invoice Id'}:
          </Text>
          <Text className="text-sm font-semibold text-SecondaryGreen">
            {' '}
            {invoice.invoiceID}
          </Text>
        </View>
        <View className="absolute right-0">
          <Button
            title={t(' Save ')}
            onPress={() => {
              createPDF();
            }}
            size="sm"
            secondary
          />
        </View>

        {/* Booking details */}

        <View className="pb-1 mt-2 mb-2 border-b-2 border-gray-200">
          <View className="flex-row my-2 ">
            <View className=" basis-1/3">
              <Text className="text-sm font-semibold text-secondaryBlack">
                {t('booking ID')}:{' '}
              </Text>
            </View>
            <View className="basis-2/3">
              <Text className="text-base font-medium text-primaryGrey">
                {invoice.bookingID.bookingID}
              </Text>
            </View>
          </View>
          <View className="flex-row my-2">
            <View className="basis-1/3">
              <Text className="text-sm font-semibold text-secondaryBlack">
                {t('date')}:{' '}
              </Text>
            </View>
            <View className="basis-2/3">
              {
                invoice.createdAt ? (
                  <Text className="text-base font-medium text-primaryGrey ">
                  {String(invoice.createdAt).split('T')[0]}
                </Text>
                ):(
                  <Text className="text-base font-medium text-primaryGrey ">
                 ''
                </Text>
                )
              }
            
            </View>
          </View>
        </View>

        {/* Customer Info */}
        <View className="pb-1 mb-1 border-b-2 border-gray-200">
          <Text className="my-1 text-lg font-bold text-secondaryBlack">
            {t('Customer Information')}
          </Text>
          <View className="flex-row my-2">
            <View className="basis-1/3">
              <Text className="text-sm font-semibold text-secondaryBlack">
                {t('name')}:
              </Text>
            </View>
            <View className="basis-2/3">
              <Text className="text-base font-medium text-primaryGrey">
                {invoice.customerID.firstName} {invoice.customerID.lastName}
              </Text>
            </View>
          </View>
          <View className="flex-row my-2">
            <View className="basis-1/3">
              <Text className="text-sm font-semibold text-secondaryBlack">
                no:
              </Text>
            </View>
            <View className="basis-2/3">
              <Text className="text-base font-medium text-primaryGrey">
                {invoice.customerID.phone}
              </Text>
            </View>
          </View>
          <View className="flex-row my-2">
            <View className="basis-1/3">
              <Text className="text-sm font-semibold text-secondaryBlack">
                {t('address')}:
              </Text>
            </View>
            <View className="basis-2/3">
              <Text className="text-base font-medium text-primaryGrey">
                {invoice.customerID.address}
              </Text>
            </View>
          </View>
        </View>

        {/* Tasker Info */}

        <View className="pb-1 my-1 border-b-2 border-gray-200">
          <Text className="mb-1 text-lg font-bold text-secondaryBlack">
            {t('Tasker Information')}
          </Text>
          <View className="flex-row my-2">
            <View className="basis-1/3">
              <Text className="text-sm font-semibold text-secondaryBlack">
                {t('name')}:
              </Text>
            </View>
            <View className="basis-2/3">
              <Text className="text-base font-medium text-primaryGrey">
                {invoice.taskerID.firstName} {invoice.taskerID.lastName}
              </Text>
            </View>
          </View>
          <View className="flex-row my-2">
            <View className="basis-1/3">
              <Text className="text-sm font-semibold text-secondaryBlack">
                no:
              </Text>
            </View>
            <View className="basis-2/3">
              <Text className="text-base font-medium text-primaryGrey ">
                {invoice.taskerID.phone}
              </Text>
            </View>
          </View>
          <View className="flex-row my-2">
            <View className="basis-1/3">
              <Text className="text-sm font-semibold text-secondaryBlack">
                {t('address')}:
              </Text>
            </View>
            <View className="basis-2/3">
              <Text className="text-base font-medium text-primaryGrey">
                {invoice.taskerID.address}
              </Text>
            </View>
          </View>
        </View>

        {/* Item info */}

        <View className="mt-5 border-b-2 border-gray-500">
          <Text className="text-lg font-bold text-secondaryBlack">
            {t('Invoice Items')}
          </Text>
          {invoice.items.map((item, index) => (
            <View className="flex-row justify-between my-5" key={index}>
              <Text className="text-base font-medium">{item.itemName}</Text>
              <Text className="text-base">
                {item.Quantity} x Rs.{item.unitPrice}
              </Text>
              <Text className="text-base font-medium">
                {calculateItemTotal(item)}
              </Text>
            </View>
          ))}
        </View>

        {/* Sub total */}
        <View className="flex-row justify-between mt-2">
          <Text className="text-base font-medium text-secondaryBlack">
            Subtotal
          </Text>
          <Text className="text-base font-medium ">
            {invoice.subTotalPrice}
          </Text>
        </View>

        {/* service fee */}
        <View className="flex-row justify-between mt-2">
          <Text className="text-base font-medium text-secondaryBlack">
            Service fee
          </Text>
          <Text className="text-base font-medium ">{invoice.serviceFee}</Text>
        </View>

        {/* promo discount */}
        <View className="flex-row justify-between mt-2">
          <Text className="text-base font-medium text-secondaryBlack">
            Promo
          </Text>
          <Text className="text-base font-medium ">
            -{invoice.promoDiscount}
          </Text>
        </View>

        {/* Total */}
        <View className="flex-row justify-between mt-2 mb-14">
          <Text className="text-base font-medium text-secondaryBlack">
            Total
          </Text>
          <Text className="text-base font-bold text-secondaryBlack">
            Rs. {invoice.totalPrice}
          </Text>
        </View>
      </ScrollView>
    );
  }
};

export default OrderInvoiceScreen;

const htimlContent = `
`;
