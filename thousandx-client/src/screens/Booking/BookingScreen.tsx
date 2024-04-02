import * as React from 'react';
import {createMaterialTopTabNavigator} from '@react-navigation/material-top-tabs';

import {Colors} from '../../utils/Colors';
import {ActivityIndicator, FlatList, StatusBar, Text, View} from 'react-native';
import {useCallback, useState} from 'react';
import OrderLabel from '../../components/orderLabel/orderLabel';
import {Header} from '../../components/HeaderNav';
import {SafeAreaView} from 'react-native-safe-area-context';
import {useFocusEffect} from '@react-navigation/native';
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
              tabBarActiveTintColor: Colors.PrimaryBlack,
              //tabBarContentContainerStyle: {flexBasis: 1},
              // tabBarShowLabel: false,
              tabBarLabelStyle: {
                //color: Colors.PrimaryBlack,
                //fontFamily: FontFamily,
                fontSize: 16,
                letterSpacing: 0.5,
                fontWeight: 'normal',
                textTransform: 'none',
              },
              tabBarInactiveTintColor: Colors.PrimaryGrey,
              tabBarStyle: {
                marginTop: 0,
                elevation: 0,
                backgroundColor: Colors.PrimaryWhite,
                shadowColor: Colors.PrimaryWhite,
                //marginHorizontal: 20,
                //borderRadius: 25,
                //marginHorizontal: 10,
              },
              tabBarItemStyle: {},
              //tabBarGap: 1,
              tabBarIndicatorStyle: {height: 1.5},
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

  const fetchDataFromMongoDB = useCallback(() => {
    try {
      const res = connection.get('bookings/ongoing');
      res.then(response => {
        setBookings(response.data);
        setLoading(false);
      });
    } catch (e) {
      console.log('Error', e);
    }
  }, [connection]);

  useFocusEffect(
    useCallback(() => {
      fetchDataFromMongoDB();
    }, [fetchDataFromMongoDB]),
  );

  //loading view when data set loading
  if (isLoading) {
    return (
      <View className="flex-1 mt-10 bg-primaryLightGrey">
        <ActivityIndicator size={'large'} color={Colors.PrimaryBlack} />
      </View>
    );
  } else {
    return bookings.length === 0 ? (
      <View className="flex-1 justify-center bg-primaryLightGrey">
        <Text className="text-lg self-center">
          You don't have any ongoing services
        </Text>
      </View>
    ) : (
      <View className="flex-1 pb-20 bg-primaryLightGrey">
        <FlatList
          //keyExtractor={item => item.id}
          data={bookings}
          renderItem={({item}) => <OrderLabel item={item} />}
        />
      </View>
    );
  }
};

//-------------------------------------------Completed orders screen

const CompletedList: React.FC = () => {
  const [bookings, setBookings] = useState([]);
  const [isLoading, setLoading] = useState(true);
  const connection = useConnection();

  const fetchDataFromMongoDB = useCallback(() => {
    try {
      const res = connection.get('bookings/completed');
      res.then(response => {
        setBookings(response.data);
        setLoading(false);
      });
    } catch (e) {
      console.log('Error', e);
    }
  }, [connection]);

  useFocusEffect(
    useCallback(() => {
      fetchDataFromMongoDB();
    }, [fetchDataFromMongoDB]),
  );

  //loading view when data set loading
  if (isLoading) {
    return (
      <View className="flex-1 mt-10 bg-primaryLightGrey">
        <ActivityIndicator size={'large'} color={Colors.PrimaryBlack} />
      </View>
    );
  } else {
    return bookings.length === 0 ? (
      <View className="flex-1 justify-center bg-primaryLightGrey">
        <Text className="text-lg self-center">
          You don't have any completed services
        </Text>
      </View>
    ) : (
      <View className="h-[100vh] bg-primaryLightGrey">
        <FlatList
          //keyExtractor={item => item.id}
          data={bookings}
          renderItem={({item}) => <OrderLabel item={item} />}
        />
      </View>
    );
  }
};

//-------------------------------------------Cancelled orders screen

const CancelledList: React.FC = () => {
  const [bookings, setBookings] = useState([]);
  const [isLoading, setLoading] = useState(true);
  const connection = useConnection();

  const fetchDataFromMongoDB = useCallback(() => {
    try {
      const res = connection.get('bookings/cancelled');
      res.then(response => {
        setBookings(response.data);
        setLoading(false);
      });
    } catch (e) {
      console.log('Error', e);
    }
  }, [connection]);

  useFocusEffect(
    useCallback(() => {
      fetchDataFromMongoDB();
    }, [fetchDataFromMongoDB]),
  );

  //loading view when data set loading
  if (isLoading) {
    return (
      <View className="flex-1 mt-10 bg-primaryLightGrey">
        <ActivityIndicator size={'large'} color={Colors.PrimaryBlack} />
      </View>
    );
  } else {
    return bookings.length === 0 ? (
      <View className="flex-1 justify-center bg-primaryLightGrey">
        <Text className="text-lg self-center">
          You don't have any cancelled services
        </Text>
      </View>
    ) : (
      <View className="h-[100vh] bg-primaryLightGrey">
        <FlatList
          //keyExtractor={item => item.id}
          data={bookings}
          renderItem={({item}) => <OrderLabel item={item} />}
        />
      </View>
    );
  }
};
