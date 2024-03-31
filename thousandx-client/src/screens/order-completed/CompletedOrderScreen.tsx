import {Screen, useNav} from '../../navigation/RootNavigation';
import {Image, Pressable, ScrollView, View} from 'react-native';
import {
  KeyboardAvoidingView,
  Text,
  TouchableOpacity,
} from '../../components/rneui';
import React, {useEffect, useState} from 'react';
import {useTranslation} from 'react-i18next';
import Header from '../../components/header/HeaderJiyath';
import Icon from 'react-native-vector-icons/FontAwesome6';
import {Colors} from '../../utils/Colors';
import OrdersInfo from '../../data/OrderInfo';
import CompletedOrdersInfo from '../../data/CompletedOrderInfo';
import {invoiceData} from '../../data/InvoiceData';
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

  // Function to navigate to Review screen
  const goToReviewScreen = () => {
    navigation.navigate('Review');
  };

  // Function to navigate to ChatScreen
  const goToChatScreen = () => {
    navigation.navigate('ChatScreen');
  };

  // Function to navigate to OrderInvoice screen
  const goToInvoiceScreen = () => {
    navigation.navigate('OrderInvoice');
  };

  //api call for order details
  useEffect(() => {
    axios
      .get('http://10.0.2.2:4000/dev/api/v1/completedOrder/1')
      .then(res => {
        //console.log(res.data);
        setCompletedOrderDetails(res.data);
        // setLoading(false);
      })
      .catch(err => {
        console.log(err);
      });
      //console.log(completedOrderDetails);
  }, []);


  //api call for price details
  useEffect(() => {
    axios
      .get('http://10.0.2.2:4000/dev/api/v1/booking/invoice/invoiceId')
      .then(res => {
        //console.log(res.data);
        setPriceDetails(res.data);
        // setLoading(false);
      })
      .catch(err => {
        console.log(err);
      });
      console.log(priceDetails);
      console.log(priceDetails.bookingID)
  }, []);

  return (

    <KeyboardAvoidingView>
      <ScrollView
        keyboardShouldPersistTaps={'handled'}
        className="bg-white h-screen">
        <View className="p-8 pb-0 pt-0 flex items-center bg-white h-full">
          {/* Header */}
          <Header
            title={'Completed Order'}
            onPress={() => {
              // Navigating back
              navigation.goBack();
            }}
          />
          <View>
            {/* Order details */}
            <View className="pt-5 divide-y divide-black space-y-5">
              <View>
                {/* Order ID */}
                <View className="flex flex-row justify-center ">
                  <Text className="text-cyan-500">Order ID : {completedOrderDetails._id}</Text>
                </View>
                {/* Order completion message */}
                <View className="flex flex-row justify-center">
                  <Text className="text-lg font-bold">Order Completed!</Text>
                </View>
                {/* Tasker completion message */}
                <View className="flex flex-row justify-center">
                  <Text>
                    <Text className="text-primaryBlue font-semibold">
                      {completedOrderDetails.businessName}
                    </Text>{' '}
                    has completed your task.
                  </Text>
                </View>
                {/* Thank you message */}
                <View className="flex flex-row justify-center">
                  <Text>Thanks for taking service from us.</Text>
                </View>
                {/* Order details */}
                <View className="pt-3">
                  <View className="flex flex-row space-x-2">
                    {/* Tasker location */}
                    <Icon
                      name="location-dot"
                      size={20}
                      color={Colors.PrimaryGrey}></Icon>
                    <Text className="text-sm">{completedOrderDetails.taskerLocation}</Text>
                  </View>
                  {/* Order date and time */}
                  <View className="flex flex-row space-x-2 pt-2">
                    <Icon
                      name="calendar-week"
                      size={15}
                      color={Colors.PrimaryGrey}></Icon>
                    <Text className="text-sm">
                      {completedOrderDetails.date}, {completedOrderDetails.time}
                    </Text>
                  </View>
                </View>
              </View>
              {/* Action buttons */}
              <View className="flex flex-row space-x-20 justify-center pt-5">
                {/* Button to navigate to Review screen */}
                <Pressable onPress={goToReviewScreen}>
                  <View>
                    <Icon
                      name="star"
                      size={35}
                      color={Colors.PrimaryBlue}></Icon>
                  </View>
                </Pressable>
                {/* Button to navigate to ChatScreen */}
                <Pressable onPress={goToChatScreen}>
                  <View>
                    <Icon
                      name="message"
                      size={35}
                      color={Colors.PrimaryBlue}></Icon>
                  </View>
                </Pressable>
                {/* Button to navigate to OrderInvoice screen */}
                <TouchableOpacity onPress={goToInvoiceScreen}>
                  <View>
                    <Icon
                      name="file-invoice"
                      size={35}
                      color={Colors.PrimaryBlue}></Icon>
                  </View>
                </TouchableOpacity>
              </View>
              {/* Order and price details */}
              <View>
                {/* Order details */}
                <View className="flex flex-row space-x-2 pt-5">
                  <Icon
                    name="circle-info"
                    size={15}
                    color={Colors.PrimaryGrey}></Icon>
                  <View>
                    <Text className="text-base font-semibold">
                      Order Details
                    </Text>
                    <Text className="text-sm">{completedOrderDetails.serviceType}</Text>
                  </View>
                </View>
                
                {/* Price details */}
                <View className="flex flex-row space-x-2 pt-5">
                  <Icon name="tag" size={15} color={Colors.PrimaryGrey}></Icon>
                  <View>
                    <Text className="text-base font-semibold">
                      Price Details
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
                
                {/* Picture of completed work */}
                <View className="flex flex-row space-x-2 pt-5">
                  <Icon
                    name="image"
                    size={15}
                    color={Colors.PrimaryGrey}></Icon>
                  <View>
                    <Text className="text-base font-semibold">
                      Picture of completed work
                    </Text>
                    {/* Display image of completed work */}
                    <Image
                      source={completedOrder.completedWorkImages}
                      className="w-32 h-32"
                    />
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
