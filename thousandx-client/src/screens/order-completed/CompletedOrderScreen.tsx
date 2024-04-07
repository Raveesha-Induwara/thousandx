import {Screen, useNav} from '../../navigation/RootNavigation';
import {Image, Dimensions, ScrollView, View, StatusBar} from 'react-native';
import {
  KeyboardAvoidingView,
  Text,
  TouchableOpacity,
} from '../../components/rneui';
import React, {useEffect, useState} from 'react';
import {useTranslation} from 'react-i18next';
import {Header} from '../../components/HeaderNav';
import Icon from 'react-native-vector-icons/FontAwesome6';
import {Colors} from '../../utils/Colors';
import OrdersInfo from '../../data/OrderInfo';
import CompletedOrdersInfo from '../../data/CompletedOrderInfo';
import {invoiceData} from '../../data/InvoiceData';
import TimeSlots from '../../data/TimeSlots';
import {paymentMethodInfo} from '../../data/PaymentMethods';
import TaskerDetails from '../../data/TaskerDetails';
import axios from 'axios';

// Define the CompletedOrderScreen component
export const CompletedOrderScreen: Screen<'CompletedOrder'> = ({route}) => {
  const navigation = useNav(); // Navigation instance
  const [order, setOrder] = useState(OrdersInfo); // State for current order information
  const [invoice, setInvoice] = useState(invoiceData); // State for invoice data
  const [completedOrder, setCompletedOrder] = useState(CompletedOrdersInfo); // State for completed order information
  const {t} = useTranslation(); // Translation function
  const [completedOrderDetails, setCompletedOrderDetails] = useState({});
  const [priceDetails, setPriceDetails] = useState([]);

  // Create instance of TimeSlots class
  const timeSlots = new TimeSlots();

  const taskerDetails = new TaskerDetails(); // Tasker details data

  // Get screen dimension
  const screenWidth = Dimensions.get('window').width;
  const screenHeight = Dimensions.get('window').height;

  // RPH and RPW are functions to set responsive width and height
  const RPW = (percentage: number) => {
    return (percentage / 100) * screenWidth;
  };

  const RPH = (percentage: number) => {
    return (percentage / 100) * screenHeight;
  };
  //api call for order details
  // useEffect(() => {
  //   axios
  //     .get('http://10.0.2.2:4000/dev/api/v1/completedOrder/1')
  //     .then(res => {
  //       //console.log(res.data);
  //       setCompletedOrderDetails(res.data);
  //       // setLoading(false);
  //     })
  //     .catch(err => {
  //       console.log(err);
  //     });
  //   //console.log(completedOrderDetails);
  // }, []);

  //api call for price details
  // useEffect(() => {
  //   axios
  //     .get('http://10.0.2.2:4000/dev/api/v1/booking/invoice/invoiceId')
  //     .then(res => {
  //       //console.log(res.data);
  //       setPriceDetails(res.data);
  //       // setLoading(false);
  //     })
  //     .catch(err => {
  //       console.log(err);
  //     });
  //   console.log(priceDetails);
  //   console.log(priceDetails.bookingID);
  // }, []);

  return (
    <KeyboardAvoidingView>
      <StatusBar
        backgroundColor={Colors.PrimaryWhite}
        barStyle={'dark-content'}
      />

      <ScrollView
        keyboardShouldPersistTaps={'handled'}
        className=" bg-white h-screen">
        {/* Header */}
        {/* <View className="mt-0 ">
          <Header title={t('Booking Completed')} />
        </View> */}
        <View className="pb-10 pt-0" style={{marginHorizontal: RPW(6)}}>
          <View style={{marginHorizontal: RPW(6)}}>
            {/* Order details */}
            <View>
              <View className=" pb-8 flex flex-row justify-center my-5">
                <Icon
                  name="circle-check"
                  size={125}
                  color={Colors.SecondaryBlue}></Icon>
              </View>
              {/* Action buttons */}

              <View className="flex flex-row justify-center">
                <Text className="text-lg font-semibold">Booked and Done!</Text>
              </View>
              <View className="pt-2 flex flex-row justify-center">
                <Text className="text-primaryBlue">Order Id : </Text>
              </View>

              <View className="bg-primaryLightGrey my-5 pb-3 pl-3 flex flex-col divide-y">
                <View className="divide-y divide-black">
                  <View className="flex flex-row space-x-2 pt-5 pb-5">
                    <Icon
                      name="indent"
                      size={20}
                      color={Colors.SecondaryBlue}></Icon>
                    <View>
                      <Text className="text-base font-medium">
                        {taskerDetails.taskerInfo[0].taskTitle}
                      </Text>
                      <Text className="text-sm text-primaryGrey">
                        {taskerDetails.taskerInfo[0].task}
                      </Text>
                    </View>
                  </View>

                  <View className="pt-5 pb-5 flex flex-row justify-start space-x-5">
                    <View>
                      <Image
                        className="h-10 w-10  rounded-full "
                        source={require('../../assets/app-images/tasker.jpg')}
                      />
                    </View>
                    <View className="flex flex-col align-middle">
                      <Text className="text-base font-medium">
                        {taskerDetails.taskerInfo[0].name}
                      </Text>
                      <View className="flex flex-row space-x-3">
                        <Icon
                          name="star"
                          size={15}
                          className="gap-2"
                          color={Colors.PrimaryYellow}
                        />
                        <Text className=" font-semibold text-sm text-primaryBlue">
                          {taskerDetails.taskerInfo[0].rating}
                        </Text>
                        <Text className=" font-semibold text-sm text-primaryBlue">
                          ( {taskerDetails.taskerInfo[0].reviewCount} reviews )
                        </Text>
                      </View>
                    </View>
                  </View>
                </View>
              </View>

              <View className="mb-10">
                {/* Order and price details */}
                <View className="pt-3 divide-y divide-black space-y-5">
                  {/* Order details */}
                  <View className="flex flex-row space-x-2 pt-5">
                    <Icon
                      name="clock"
                      size={20}
                      color={Colors.SecondaryBlue}></Icon>
                    <View>
                      <Text className="text-base font-medium">Date & Time</Text>
                      <Text className="text-sm text-primaryGrey">
                        {timeSlots.timeSlotInfo[0].slotsp[0].name},{' '}
                        {timeSlots.timeSlotInfo[0].date}
                      </Text>
                    </View>
                  </View>

                  {/* Price details */}
                  <View className="flex flex-row space-x-2 pt-5">
                    <Icon
                      name="comments-dollar"
                      size={20}
                      color={Colors.SecondaryBlue}></Icon>
                    <View>
                      <Text className="text-base font-medium">Paid with</Text>
                      <Text className="text-sm text-primaryGrey">
                        {paymentMethodInfo[1].method}
                      </Text>

                      {/* Invoice items */}
                      {/* {priceDetails.items.map(item => (
                      <View key={item.id} className="flex flex-row space-x-10">
                        <Text>{item.itemName}</Text>
                        <Text>
                          {item.Quantity} x {item.unitPrice}
                        </Text>
                        <Text>{item.totalPrice}</Text>
                      </View>
                    ))} */}
                    </View>
                  </View>
                </View>
              </View>
            </View>
          </View>
          {/* Placeholder */}
          {/* <Text>{route.params.username}</Text> */}
          {/* <Text>{route.params.password}</Text> */}
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};
