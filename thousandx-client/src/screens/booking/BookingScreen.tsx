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
import axios from 'axios';
import {useFocusEffect} from '@react-navigation/native';
import {use} from 'i18next';
import {useConnection} from '@sezenta/react-native-connection';
// import {useTranslation} from 'react-i18next';
const Tab = createMaterialTopTabNavigator();

//-------------------------------------------top navigation bar

export const BookingScreen: React.FC = () => {
  return (
    <SafeAreaView className="flex-1">
      <StatusBar
        backgroundColor={Colors.PrimaryWhite}
        barStyle={'dark-content'}
      />
      <View className="flex-1">
        {/* Header Component */}
        <View className="">
          <Header title="Bookings" />
        </View>

        {/* Top Tab Navigator */}
        <View className="flex-1 -mt-10">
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
                fontWeight: 'bold',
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
      </View>
    </SafeAreaView>
  );
};

//-------------------------------------------Ongoing orders screen

const OngoingList: React.FC = () => {
  const [bookings, setBookings] = useState([]);
  const [isLoading, setLoading] = useState(true);
  const connection = useConnection();

  //api call
  // const fetchDataFromMongoDB = async () => {
  //   axios
  //     .get('http://10.0.2.2:3000/dev/api/v1/bookings/ongoing')
  //     .then(res => {
  //       //console.log(res.data);
  //       setBookings(res.data);
  //       setLoading(false);
  //     })
  //     .catch(err => {
  //       console.log(err);
  //     });
  // };

  const fetchDataFromMongoDB = () => {
    try {
      const res = connection.get('bookings/ongoing');
      res.then(res => {
        setBookings(res.data);
        setLoading(false);
      });
    } catch (e) {
      console.log('Error', e);
    }
  };

  useFocusEffect(
    useCallback(() => {
      fetchDataFromMongoDB();
    }, [connection]),
  );

  //loading view when data set loading
  if (isLoading) {
    return (
      <View className="flex-1 mt-10">
        <ActivityIndicator size={'large'} color={Colors.PrimaryBlue} />
      </View>
    );
  } else
    return (
      <View className="flex-1 pb-20 bg-primaryLightGrey">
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

  // const fetchDataFromMongoDB = async () => {
  //   axios
  //     .get('http://10.0.2.2:3000/dev/api/v1/bookings/completed')
  //     .then(res => {
  //       //console.log(res.data);
  //       setBookings(res.data);
  //       setLoading(false);
  //     })
  //     .catch(err => {
  //       console.log(err);
  //     });
  // };

  const fetchDataFromMongoDB = () => {
    try {
      const res = connection.get('bookings/completed');
      res.then(res => {
        setBookings(res.data);
        setLoading(false);
      });
    } catch (e) {
      console.log('Error', e);
    }
  };

  useFocusEffect(
    useCallback(() => {
      fetchDataFromMongoDB();
    }, [connection]),
  );

  //loading view when data set loading
  if (isLoading) {
    return (
      <View className="flex-1 mt-10">
        <ActivityIndicator size={'large'} color={Colors.PrimaryBlue} />
      </View>
    );
  } else
    return (
      <View className="h-[100vh] bg-primaryLightGrey">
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

  // api call
  // const fetchDataFromMongoDB = async () => {
  //   axios
  //     .get('http://10.0.2.2:3000/dev/api/v1/bookings/cancelled')
  //     .then(res => {
  //       //console.log(res.data);
  //       setBookings(res.data);
  //       setLoading(false);
  //     })
  //     .catch(err => {
  //       console.log(err);
  //     });
  // };

  const fetchDataFromMongoDB = () => {
    try {
      const res = connection.get('bookings/cancelled');
      res.then(res => {
        setBookings(res.data);
        setLoading(false);
      });
    } catch (e) {
      console.log('Error', e);
    }
  };

  useFocusEffect(
    useCallback(() => {
      fetchDataFromMongoDB();
    }, [connection]),
  );

  //loading view when data set loading
  if (isLoading) {
    return (
      <View className="flex-1 mt-10">
        <ActivityIndicator size={'large'} color={Colors.PrimaryBlue} />
      </View>
    );
  } else
    return (
      <View className="h-[100vh] bg-primaryLightGrey">
        <FlatList
          //keyExtractor={item => item.id}
          data={bookings}
          renderItem={({item}) => <OrderLabel item={item} />}
        />
      </View>
    );
};
