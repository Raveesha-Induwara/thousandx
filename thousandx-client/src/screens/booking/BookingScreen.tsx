import * as React from 'react';
import {createMaterialTopTabNavigator} from '@react-navigation/material-top-tabs';

import {Colors} from '../../utils/Colors';
import {FlatList, Image, Text, TouchableOpacity, View} from 'react-native';
import {Props} from 'react-native-tab-view/lib/typescript/src/TabBar';
import {FontFamily} from '../../utils/Colors';
import {useEffect, useState} from 'react';
import AntDesign from 'react-native-vector-icons/AntDesign';
import OrdersList from '../../data/OrdersList';
import {ImageProps} from '@rneui/base';
import {useNav} from '../../navigation/RootNavigation';
import OrderLabel from '../../components/orderLabel/orderLabel';
import {Header} from '../../components/HeaderNav';

// import {KeyboardAvoidingView, Text} from '../../components/rneui';
// import {useTranslation} from 'react-i18next';
// import {Colors, FontFamily} from '../../utils/Colors';
// import {FONT_FAMILY} from '../../../App';

const Tab = createMaterialTopTabNavigator();

//-------------------------------------------top navigation bar

export const BookingScreen: React.FC = () => {
  return (
    <View className="flex-1">
      <View className="-mb-5">
        <Header title="Bookings" />
      </View>
      <Tab.Navigator
        initialRouteName="Ongoing"
        screenOptions={{
          tabBarActiveTintColor: Colors.PrimaryBlue,
          //tabBarContentContainerStyle: {flexBasis: 1},
          // tabBarShowLabel: false,
          tabBarLabelStyle: {
            //color: Colors.PrimaryBlack,
            //fontFamily: FontFamily,
            fontSize: 16,
            letterSpacing: 0.5,
            textTransform: 'none',
          },
          tabBarInactiveTintColor: Colors.PrimaryBlack,
          tabBarStyle: {
            marginTop: 0,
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
    </View>
  );
};

//-------------------------------------------Ongoing orders screen

const OngoingList: React.FC = () => {
  const [orders, setOrders] = useState(OrdersList);

  const ongoingOrders = orders.filter(order => order.status === 'Ongoing');
  return (
    <View className="h-[100vh] bg-colors-PrimaryWhite">
      <FlatList
        //keyExtractor={item => item.id}
        data={ongoingOrders}
        renderItem={({item}) => <OrderLabel item={item} />}
      />
    </View>
  );
};

//-------------------------------------------Completed orders screen

const CompletedList: React.FC = () => {
  const [orders, setOrders] = useState(OrdersList || []);

  const completedOrders = orders.filter(order => order.status === 'Completed');

  return (
    <View className="h-[100vh] bg-colors-PrimaryWhite">
      <FlatList
        //keyExtractor={item => item.id}
        data={completedOrders}
        renderItem={({item}) => <OrderLabel item={item} />}
      />
    </View>
  );
};

//-------------------------------------------Cancelled orders screen

const CancelledList: React.FC = () => {
  const [orders, setOrders] = useState(OrdersList || []);

  const cancelledOrders = orders.filter(order => order.status === 'Cancelled');

  return (
    <View className="h-[100vh] bg-colors-PrimaryWhite">
      <FlatList
        //keyExtractor={item => item.id}
        data={cancelledOrders}
        renderItem={({item}) => <OrderLabel item={item} />}
      />
    </View>
  );
};
