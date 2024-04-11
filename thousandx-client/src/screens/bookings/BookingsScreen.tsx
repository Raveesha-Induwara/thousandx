import * as React from 'react';
import {createMaterialTopTabNavigator} from '@react-navigation/material-top-tabs';

import {Colors} from '../../utils/Colors';
import {
  ActivityIndicator,
  FlatList,
  Image,
  StatusBar,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {useCallback, useEffect, useState} from 'react';
import OrderLabel from '../../components/orderLabel/orderLabel';
import {Header} from '../../components/HeaderNav';
import {SafeAreaView} from 'react-native-safe-area-context';
import {useFocusEffect} from '@react-navigation/native';
import {use} from 'i18next';
import {Connection, useConnection} from '@sezenta/react-native-connection';
import {useTranslation} from 'react-i18next';
// import {useTranslation} from 'react-i18next';
const Tab = createMaterialTopTabNavigator();

//-------------------------------------------top navigation bar

export const BookingsScreen: React.FC = () => {
  const {t} = useTranslation();
  return (
    <SafeAreaView className="flex-1 bg-primaryWhite">
      <StatusBar
        backgroundColor={Colors.PrimaryWhite}
        barStyle={'dark-content'}
      />
      {/* Top Tab Navigator */}
      <View className="flex-1 -mt-5">
        <Tab.Navigator
          initialRouteName="Ongoing"
          screenOptions={{
            tabBarActiveTintColor: Colors.SecondaryBlue,
            //tabBarContentContainerStyle: {flexBasis: 1},
            //tabBarShowLabel: false,
            tabBarLabelStyle: {
              //color: Colors.PrimaryBlack,
              //fontFamily: FontFamily,
              fontSize: 16,
              letterSpacing: 0.5,
              fontWeight: '500',
              textTransform: 'none',
            },
            tabBarInactiveTintColor: Colors.PrimaryBlack,
            tabBarStyle: {
              marginTop: 0,
              elevation: 0,
              //backgroundColor: Colors.PrimaryLightGrey,
              //shadowColor: Colors.PrimaryWhite,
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
          <Tab.Screen name={t('Ongoing')} component={OngoingList} />
          <Tab.Screen name={t('Completed')} component={CompletedList} />
          <Tab.Screen name={t('Cancelled')} component={CancelledList} />
        </Tab.Navigator>
      </View>
    </SafeAreaView>
  );
};

//-------------------------------------------Ongoing orders screen

const OngoingList: React.FC = () => {
  const [bookings, setBookings] = useState([]);
  const connection = useConnection();
  const [isLoading, setLoading] = useState<boolean>(false);
  const {t} = useTranslation();

  //fetch Data From MongoDB
  useFocusEffect(
    useCallback(() => {
      const fetchData = async () => {
        setLoading(true);
        try {
          const res = await connection.get('bookings/ongoing');
          setBookings(res.data);
        } catch (error) {
          console.log('Error', error);
        } finally {
          setLoading(false);
        }
      };
      fetchData();
    }, [connection]),
  );

  //loading view when data set loading
  if (isLoading) {
    return (
      <View className="justify-center flex-1 -mt-10 bg-primaryWhite">
        <ActivityIndicator size={'large'} color={Colors.PrimaryBlue} />
      </View>
    );
  } else if (bookings.length == 0) {
    return (
      <View className="justify-center flex-1 -mt-10 bg-primaryWhite">
        <Text className="font-bold text-center text-l">
          {t('Empty Bookings')}
        </Text>
        <Text className="text-sm text-center">
          {t('no any ongoing booking..')}
        </Text>
      </View>
    );
  } else
    return (
      <View className="flex-1 pb-20 bg-primaryWhite">
        <FlatList
          //keyExtractor={item => item.id}
          data={bookings}
          renderItem={({item}) => <OrderLabel item={item} />}
        />
      </View>
    );
};

//-------------------------------------------Completed orders screen

const CompletedList: React.FC = () => {
  const [bookings, setBookings] = useState([]);
  const [isLoading, setLoading] = useState(true);
  const connection = useConnection();
  const {t} = useTranslation();

  //fetch Data From MongoDB
  useFocusEffect(
    useCallback(() => {
      const fetchData = async () => {
        setLoading(true);
        try {
          const res = await connection.get('bookings/completed');
          setBookings(res.data);
        } catch (error) {
          console.log('Error', error);
        } finally {
          setLoading(false);
        }
      };
      fetchData();
    }, [connection]),
  );

  //loading view when data set loading
  if (isLoading) {
    return (
      <View className="justify-center flex-1 -mt-10 bg-primaryWhite">
        <ActivityIndicator size={'large'} color={Colors.PrimaryBlue} />
      </View>
    );
  } else if (bookings.length == 0) {
    return (
      <View className="justify-center flex-1 -mt-10 bg-primaryWhite">
        <Text className="font-bold text-center text-l">
          {t('Empty Bookings')}
        </Text>
        <Text className="text-sm text-center">
          {t('no any completed booking..')}
        </Text>
      </View>
    );
  } else
    return (
      <View className="h-[100vh] bg-primaryWhite">
        <FlatList
          //keyExtractor={item => item.id}
          data={bookings}
          renderItem={({item}) => <OrderLabel item={item} />}
        />
      </View>
    );
};

//-------------------------------------------Cancelled orders screen

const CancelledList: React.FC = () => {
  const [bookings, setBookings] = useState([]);
  const [isLoading, setLoading] = useState(true);
  const connection = useConnection();
  const {t} = useTranslation();

  //fetch Data From MongoDB
  useFocusEffect(
    useCallback(() => {
      const fetchData = async () => {
        setLoading(true);
        try {
          const res = await connection.get('bookings/cancelled');
          setBookings(res.data);
        } catch (error) {
          console.log('Error', error);
        } finally {
          setLoading(false);
        }
      };
      fetchData();
    }, [connection]),
  );

  //loading view when data set loading
  if (isLoading) {
    return (
      <View className="justify-center flex-1 -mt-10 bg-primaryWhite">
        <ActivityIndicator size={'large'} color={Colors.PrimaryBlue} />
      </View>
    );
  } else if (bookings.length == 0) {
    return (
      <View className="justify-center flex-1 -mt-10 bg-primaryWhite">
        <Text className="font-bold text-center text-l">
          {t('Empty Bookings')}
        </Text>
        <Text className="text-sm text-center">
          {t('no any cancelled booking..')}
        </Text>
      </View>
    );
  } else
    return (
      <View className="h-[100vh] bg-primaryWhite">
        <FlatList
          //keyExtractor={item => item.id}
          data={bookings}
          renderItem={({item}) => <OrderLabel item={item} />}
        />
      </View>
    );
};
