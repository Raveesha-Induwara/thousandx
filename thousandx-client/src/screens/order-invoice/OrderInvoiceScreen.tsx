import {View, Text, StyleSheet, ActivityIndicator} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import React, {useCallback, useState} from 'react';
import {Screen} from '../../navigation/RootNavigation';
import {Button, ScrollView} from '../../components/rneui';
import {Colors} from '../../utils/Colors';
import {useFocusEffect} from '@react-navigation/native';
import {useConnection} from '@sezenta/react-native-connection';
import {useTranslation} from 'react-i18next';

const invoiceInit = {
  invoiceId: null,
  bookingID: null,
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
  totalPrice: null,
  items: [
    {
      itemName: null,
      Quantity: null,
      unitPrice: null,
      totalPrice: null,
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
  
  //calculate item total
  const calculateItemTotal = (item:any) => {
    const unitPrice = parseFloat(item.unitPrice);
    const quantity = parseInt(item.Quantity,10);
    const total = unitPrice * quantity;
    return total;
  }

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
      <SafeAreaView className="flex-1 bg-primaryWhite">
        <ScrollView>
          <View className="flex-1 px-6 -mt-5">
            
            {/* invoice info */}
            <View className="justify-between mt-8">
              <View className="flex-row">
                <Text style={styles.label}>{'Invoice Number'}:</Text>
                <Text style={styles.text}>{invoice.invoiceId}</Text>
              </View>
              <View className="flex-row mt-1">
                <Text style={styles.label}>{t('Booking ID')}:</Text>
                <Text style={styles.text}>{invoice.bookingID}</Text>
              </View>
              <View className="flex-row mt-1">
                <Text style={styles.label}>{t('Date')}:</Text>
                <Text style={styles.text}>{invoice.createdAt}</Text>
              </View>
            </View>

            {/* Customer Info */}
            <View className="mt-2 border-t-[1px] border-colors-PrimaryBlack" />
            <View className="mt-5">
              <Text style={styles.subtitle}>{t('Customer Information')}</Text>
              <View className="flex-row my-2">
                <Text style={styles.label}>{t('Name')}:</Text>
                <Text style={styles.text}>
                  {invoice.customerID.firstName} {invoice.customerID.lastName}
                </Text>
              </View>
              <View className="flex-row my-2">
                <Text style={styles.label}>No:</Text>
                <Text style={styles.text}>{invoice.customerID.phone}</Text>
              </View>
              <View className="flex-row my-2">
                <Text style={styles.label}>{t('Address')}:</Text>
                <Text style={styles.text}>{invoice.customerID.address}</Text>
              </View>
            </View>

            {/* Tasker Info */}
            <View className="mt-2 border-t-[1px] border-colors-PrimaryBlack" />
            <View className="mt-5">
              <Text style={styles.subtitle}>{t('Tasker Information')}</Text>
              <View className="flex-row my-2">
                <Text style={styles.label}>{t('Name')}:</Text>
                <Text style={styles.text}>
                  {invoice.taskerID.firstName} {invoice.taskerID.lastName}
                </Text>
              </View>
              <View className="flex-row my-2">
                <Text style={styles.label}>No:</Text>
                <Text style={styles.text}>{invoice.taskerID.phone}</Text>
              </View>
              <View className="flex-row my-2">
                <Text style={styles.label}>{t('Address')}:</Text>
                <Text style={styles.text}>{invoice.taskerID.address}</Text>
              </View>
            </View>

            {/* Item info */}
            <View className="border-t-[1px] border-colors-PrimaryBlack mt-2" />
            <View className="mt-5">
              <Text style={styles.subtitle}>{t('Invoice Items')}</Text>
              {invoice.items.map((item, index) => (
                <View style={styles.item} key={index}>
                  <Text style={styles.itemName}>{item.itemName}</Text>
                  <Text style={styles.itemDetails}>
                    {item.Quantity} x Rs.{item.unitPrice}
                  </Text>
                  <Text style={styles.itemTotal}>Rs.{calculateItemTotal(item)}</Text>
                </View>
              ))}
            </View>

            {/* Total Amount */}
            <View className="border-t-[1px] border-colors-PrimaryBlack mt-2" />
            <View style={styles.totalContainer}>
              <Text style={styles.total}>{t('Total')}:</Text>
              <Text style={styles.total}>Rs.{invoice.totalPrice}</Text>
            </View>
          </View>
        </ScrollView>
        <View className="px-5 mb-5">
          <Button
            title={'Make Payement'}
            onPress={() => console.log('Proceed Payement process')}
            secondary
          />
        </View>
      </SafeAreaView>
    );
  }
};

const styles = StyleSheet.create({
  label: {
    color: Colors.PrimaryBlack,
    fontWeight: 'bold',
  },
  text: {
    color: 'grey',
    marginLeft: 5,
    fontWeight: '600',
  },

  subtitle: {
    color: Colors.PrimaryBlack,
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  item: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 5,
  },
  itemName: {
    fontSize: 16,
  },
  itemDetails: {},
  itemTotal: {
    fontWeight: 'bold',
  },
  totalContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 20,
  },
  total: {
    color: Colors.PrimaryBlack,
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default OrderInvoiceScreen;
