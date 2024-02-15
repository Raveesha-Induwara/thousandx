import {Screen, useNav} from '../../navigation/RootNavigation';
import * as React from 'react';
import {createMaterialTopTabNavigator} from '@react-navigation/material-top-tabs';

import {Colors} from '../../utils/Colors';
import {FlatList, Image, Text, TouchableOpacity, View} from 'react-native';
import {Props} from 'react-native-tab-view/lib/typescript/src/TabBar';
import {FONT_FAMILY} from '../../../App';
import {useEffect, useState} from 'react';
import AntDesign from 'react-native-vector-icons/AntDesign';
// import {KeyboardAvoidingView, Text} from '../../components/rneui';
// import {useTranslation} from 'react-i18next';
// import {Colors, FontFamily} from '../../utils/Colors';
// import {FONT_FAMILY} from '../../../App';

const Tab = createMaterialTopTabNavigator();

export const BookingsScreen: React.FC = () => {
  return (
    <Tab.Navigator
      initialRouteName="Ongoing"
      screenOptions={{
        tabBarActiveTintColor: Colors.PrimaryBlue,
        //tabBarContentContainerStyle: {flexBasis: 1},
        // tabBarShowLabel: false,
        tabBarLabelStyle: {
          //color: Colors.PrimaryBlack,
          fontSize: 14,
          fontFamily: FONT_FAMILY,
          letterSpacing: 0.5,
          textTransform: 'none',
        },
        tabBarInactiveTintColor: Colors.PrimaryBlack,
        tabBarStyle: {
          elevation: 0,
          backgroundColor: Colors.PrimaryLightGrey,
          shadowColor: Colors.PrimaryWhite,
          //marginHorizontal: 20,
          //borderRadius: 25,
          //marginHorizontal: 10,
        },
        tabBarItemStyle: {},
        //tabBarGap: 1,
        tabBarIndicatorStyle: {height: 1},
        tabBarPressColor: Colors.PrimaryLightGrey,
        tabBarPressOpacity: 0.2,
      }}>
      <Tab.Screen name="Ongoing" component={OngoingList} />
      <Tab.Screen name="Completed" component={CompletedList} />
      <Tab.Screen name="Cancelled" component={CancelledList} />
    </Tab.Navigator>
  );
};

interface Order {
  id: number;
  businessName: string;
  date: string;
  status: string;
  serviceType: string;
  businessProfilePhoto: string;
}

const OrderItem: React.FC<{item: Order}> = ({item}) => {
  let backgroundColor: string;

  switch (item.status) {
    case 'Ongoing':
      backgroundColor = 'green';
      break;
    case 'Cancelled':
      backgroundColor = 'red';
      break;
    case 'Completed':
      backgroundColor = 'blue';
      break;
    default:
      backgroundColor = 'gray';
      break;
  }
  return (
    <TouchableOpacity>
      <View className="flex-row p-5 my-3 mx-5 rounded-[5px] bg-colors-PrimaryLightGrey shadow-sm">
        <View className="bg-center bg-contain basis-1/3">
          <Image
            source={require('../../assets/images/c1.jpg')}
            className="w-24 h-24 "
          />
        </View>

        <View className="text-left basis-2/3">
          <Text className="mb-[5px]">
            <AntDesign
              name="user"
              size={18}
              // Inline Css added Unable to add Tailwind Css
              // eslint-disable-next-line react-native/no-inline-styles
              style={{
                width: 18,
                height: 18,
                color: Colors.PrimaryGrey,
                alignContent: 'center',
              }}
            />
            <Text className="font-bold text-colors-PrimaryBlue">
              {' '}
              {item.businessName}
            </Text>
          </Text>
          <Text className="mb-[2px]">Service Type: {item.serviceType}</Text>
          <Text className="mb-[2px]">Status: {item.status}</Text>
          <Text className="mb-[2px]">
            <AntDesign
              name="calendar"
              size={18}
              // Inline Css added Unable to add Tailwind Css
              // eslint-disable-next-line react-native/no-inline-styles
              style={{
                width: 18,
                height: 18,
                color: Colors.PrimaryBlue,
                alignContent: 'center',
              }}
            />
            <Text style={{color: backgroundColor, fontWeight: '700'}}>
              {' '}
              {item.date}
            </Text>
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const OngoingList: React.FC = () => {
  const [orders, setOrders] = useState([
    {
      id: 1,
      businessName: 'Skymax Engineers',
      date: '2024/02/11',
      status: 'Ongoing',
      serviceType: 'Tech services',
      businessProfilePhoto: '../../assets/images/c1.jpg',
    },
    {
      id: 2,
      businessName: 'AWS Cleanings',
      date: '2024/01/11',
      status: 'Ongoing',
      serviceType: 'Cleaning services',
      businessProfilePhoto: '',
    },
    {
      id: 3,
      businessName: 'ABC pvt ltd',
      date: '2024/02/11',
      status: 'Completed',
      serviceType: 'Delivery services',
      businessProfilePhoto: '',
    },
    {
      id: 4,
      businessName: 'WSO2',
      date: '2024/01/01',
      status: 'Cancelled',
      serviceType: 'Tech services',
      businessProfilePhoto: '',
    },
    {
      id: 5,
      businessName: 'TP Lawyers',
      date: '2024/02/11',
      status: 'Completed',
      serviceType: 'Lawyer services',
      businessProfilePhoto: '',
    },
    {
      id: 6,
      businessName: 'Amazon curiors',
      date: '2024/02/11',
      status: 'Ongoing',
      serviceType: 'Curior services',
      businessProfilePhoto: '',
    },
    {
      id: 8,
      businessName: 'Cloud Engineers',
      date: '2024/02/11',
      status: 'Cancelled',
      serviceType: 'Tech services',
      businessProfilePhoto: '',
    },
    {
      id: 9,
      businessName: 'WSO2',
      date: '2024/01/01',
      status: 'Ongoing',
      serviceType: 'Tech services',
      businessProfilePhoto: '',
    },
    {
      id: 10,
      businessName: 'TP Lawyers',
      date: '2024/02/11',
      status: 'Ongoing',
      serviceType: 'Lawyer services',
      businessProfilePhoto: '',
    },
    {
      id: 11,
      businessName: 'Avishka',
      date: '2024/02/11',
      status: 'Cancelled',
      serviceType: 'Lawyer services',
      businessProfilePhoto: '',
    },
  ]);

  const ongoingOrders = orders.filter(order => order.status === 'Ongoing');

  return (
    <View className="h-[100vh] bg-colors-PrimaryWhite">
      <FlatList
        keyExtractor={item => item.id}
        data={ongoingOrders}
        renderItem={({item}) => <OrderItem item={item} />}
      />
    </View>
  );
};

const CompletedList: React.FC = () => {
  const [orders, setOrders] = useState([
    {
      id: 1,
      businessName: 'Skymax Engineers',
      date: '2024/02/11',
      status: 'Ongoing',
      serviceType: 'Tech services',
    },
    {
      id: 1,
      businessName: 'AWS Cleanings',
      date: '2024/01/11',
      status: 'Ongoing',
      serviceType: 'Cleaning services',
    },
    {
      id: 1,
      businessName: 'ABC pvt ltd',
      date: '2024/02/11',
      status: 'Completed',
      serviceType: 'Delivery services',
    },
    {
      id: 1,
      businessName: 'WSO2',
      date: '2024/01/01',
      status: 'Cancelled',
      serviceType: 'Tech services',
    },
    {
      id: 1,
      businessName: 'TP Lawyers',
      date: '2024/02/11',
      status: 'Completed',
      serviceType: 'Lawyer services',
    },
    {
      id: 1,
      businessName: 'Amazon curiors',
      date: '2024/02/11',
      status: 'Ongoing',
      serviceType: 'Curior services',
    },
    {
      id: 1,
      businessName: 'Cloud Engineers',
      date: '2024/02/11',
      status: 'Cancelled',
      serviceType: 'Tech services',
    },
    {
      id: 11,
      businessName: 'Avishka',
      date: '2024/02/11',
      status: 'Cancelled',
      serviceType: 'Lawyer services',
      businessProfilePhoto: '',
    },
  ]);

  const completedOrders = orders.filter(order => order.status === 'Completed');

  return (
    <View className="h-[100vh] bg-colors-PrimaryWhite">
      <FlatList
        keyExtractor={item => item.id}
        data={completedOrders}
        renderItem={({item}) => <OrderItem item={item} />}
      />
    </View>
  );
};

const CancelledList: React.FC = () => {
  const [orders, setOrders] = useState([
    {
      id: 1,
      businessName: 'Skymax Engineers',
      date: '2024/02/11',
      status: 'Ongoing',
      serviceType: 'Tech services',
    },
    {
      id: 1,
      businessName: 'AWS Cleanings',
      date: '2024/01/11',
      status: 'Ongoing',
      serviceType: 'Cleaning services',
    },
    {
      id: 1,
      businessName: 'ABC pvt ltd',
      date: '2024/02/11',
      status: 'Completed',
      serviceType: 'Delivery services',
    },
    {
      id: 1,
      businessName: 'WSO2',
      date: '2024/01/01',
      status: 'Cancelled',
      serviceType: 'Tech services',
    },
    {
      id: 1,
      businessName: 'TP Lawyers',
      date: '2024/02/11',
      status: 'Completed',
      serviceType: 'Lawyer services',
    },
    {
      id: 1,
      businessName: 'Amazon curiors',
      date: '2024/02/11',
      status: 'Ongoing',
      serviceType: 'Curior services',
    },
    {
      id: 1,
      businessName: 'Cloud Engineers',
      date: '2024/02/11',
      status: 'Cancelled',
      serviceType: 'Tech services',
    },
    {
      id: 11,
      businessName: 'Avishka',
      date: '2024/02/11',
      status: 'Cancelled',
      serviceType: 'Lawyer services',
      businessProfilePhoto: '',
    },
  ]);

  const cancelledOrders = orders.filter(order => order.status === 'Cancelled');

  return (
    <View className="h-[100vh] bg-colors-PrimaryWhite">
      <FlatList
        //keyExtractor={item => item.id}
        data={cancelledOrders}
        renderItem={({item}) => <OrderItem item={item} />}
      />
    </View>
  );
};
