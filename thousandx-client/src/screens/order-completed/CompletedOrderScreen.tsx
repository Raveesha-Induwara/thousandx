import {Screen, useNav} from '../../navigation/RootNavigation';
import {Image, Pressable, ScrollView, View} from 'react-native';
import {KeyboardAvoidingView, Text, TouchableOpacity} from '../../components/rneui';
import React, {useState} from 'react';
import {useTranslation} from 'react-i18next';
import Header from '../../components/Header/HeaderNav';
import Icon from 'react-native-vector-icons/FontAwesome6';
import {Colors} from '../../utils/Colors';
import OrdersInfo from '../../data/OrderInfo';
import CompletedOrdersInfo from '../../data/CompletedOrderInfo';
import {invoiceData} from '../../data/InvoiceData';
import FontAwesomeIcon from 'react-native-vector-icons/FontAwesome6';

export const CompletedOrderScreen: Screen<'CompletedOrder'> = ({route}) => {
  const navigation = useNav();
  const [order, setOrder] = useState(OrdersInfo);
  const [invoice, setInvoice] = useState(invoiceData);
  const [completedOrder, setCompletedOrder] = useState(CompletedOrdersInfo);
  const {t} = useTranslation();

  const goToReviewScreen = () => {
    navigation.navigate('Review');
  }

  const goToChatScreen = () => {
    navigation.navigate('TaskerProfile');
  }

  const goToInvoiceScreen = () => {
    navigation.navigate('OrderInvoice');
  }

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
            <View className="pt-5 divide-y divide-black space-y-5">
              <View>
                <View className="flex flex-row justify-center ">
                  <Text className="text-cyan-500">Order ID : {order.id}</Text>
                </View>
                <View className="flex flex-row justify-center">
                  <Text className="text-lg font-bold">Order Completed!</Text>
                </View>
                <View className="flex flex-row justify-center">
                  <Text>
                    <Text className="text-primaryBlue font-semibold">
                      {order.businessName}
                    </Text>{' '}
                    has completed your task.
                  </Text>
                </View>
                <View className="flex flex-row justify-center">
                  <Text>Thanks for taking service from us.</Text>
                </View>
                <View className="pt-3">
                  <View className="flex flex-row space-x-2">
                    <Icon
                      name="location-dot"
                      size={20}
                      color={Colors.PrimaryGrey}></Icon>
                    <Text className="text-sm">{order.Taskerlocation}</Text>
                  </View>
                  <View className="flex flex-row space-x-2 pt-2">
                    <Icon
                      name="calendar-week"
                      size={15}
                      color={Colors.PrimaryGrey}></Icon>
                    <Text className="text-sm">{order.date}, {order.time}</Text>
                  </View>
                </View>
              </View>
              <View className="flex flex-row space-x-20 justify-center pt-5">
                <Pressable onPress={goToReviewScreen}>
                  <View>
                    <Icon
                      name="star"
                      size={35}
                      color={Colors.PrimaryBlue}></Icon>
                  </View>
                </Pressable>

                <Pressable onPress={goToChatScreen}>
                <View>
                  <Icon
                    name="message"
                    size={35}
                    color={Colors.PrimaryBlue}></Icon>
                </View>
                </Pressable>


                <TouchableOpacity onPress={goToInvoiceScreen}>
                <View>
                  <Icon
                    name="file-invoice"
                    size={35}
                    color={Colors.PrimaryBlue}></Icon>
                </View>
                </TouchableOpacity>
                
              

              </View>
              <View>
                <View className="flex flex-row space-x-2 pt-5">
                  <Icon
                    name="circle-info"
                    size={15}
                    color={Colors.PrimaryGrey}></Icon>

                  <View>
                    <Text className="text-base font-semibold">
                      Order Details
                    </Text>
                    <Text className="text-sm">{order.serviceType}</Text>
                  </View>
                </View>

                <View className="flex flex-row space-x-2 pt-5">
                  <Icon
                    name="tag"
                    size={15}
                    color={Colors.PrimaryGrey}></Icon>

                  <View>
                    <Text className="text-base font-semibold">
                      Price Details
                    </Text>
                    {/* <Text className="text-sm">Driver for 3 hours</Text> */}
                    {invoice.items.map(item => (
                      <View key={item.id} className="flex flex-row space-x-10">
                        <Text>{item.name}</Text>
                        <Text>{item.quantity} x {item.price}</Text>
                        <Text>{item.total}</Text>
                      </View>
                    ))}
                  </View>
                </View>


                <View className="flex flex-row space-x-2 pt-5">
                  <Icon
                    name="image"
                    size={15}
                    color={Colors.PrimaryGrey}></Icon>

                  <View>
                    <Text className="text-base font-semibold">
                      Picture of completed work
                    </Text>
                    <Image source={completedOrder.completedWorkImages} className="w-32 h-32"/>
                    
                  </View>
                </View>


                
              </View>
            </View>
          </View>
          {/* <Text>{route.params.username}</Text> */}
          {/* <Text>{route.params.password}</Text> */}
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};
