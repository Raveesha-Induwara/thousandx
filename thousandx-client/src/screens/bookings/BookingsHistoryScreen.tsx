import * as React from 'react';
import {Colors} from '../../utils/Colors';
import {
  ActivityIndicator,
  Alert,
  FlatList,
  RefreshControl,
  View,
} from 'react-native';
import {ScrollView, Text} from '../../components/rneui';
import {useCallback, useState} from 'react';
import {OrderLabel} from '../../components/orderLabel/OrderLabel';
import {useFocusEffect} from '@react-navigation/native';
import {useConnection, useUser} from '@sezenta/react-native-connection';
import {useTranslation} from 'react-i18next';
import {Screen} from '../../navigation/RootNavigation';
import {createMaterialTopTabNavigator} from '@react-navigation/material-top-tabs';

const Tab = createMaterialTopTabNavigator();

interface Booking {
  _id: string;
  bookingID: string;
  taskerID: {
    _id: string;
    phone: string;
    firstName: string;
    lastName: string;
    district: string;
    homeTown: string;
    profilePic: string;
    serviceType: string;
    subServiceCategory: string;
    serviceCategory: string;
    hourlyRate: number;
    description: string;
    noOfReviews: number;
    averageRate: number;
    NIC: string;
    email: string;
    dob: string;
    address: string;
  };
  jobDescription: string;
  scheduledDate: string;
  timeSlot: string;
  clientAddress: string;
  status: string;
  paymentMethod: string;
  isAccepted: boolean;
}

export const BookingsHistoryScreen: Screen<'BookingsHistory'> = ({}) => {
  const {t} = useTranslation();
  return (
    <Tab.Navigator
      initialRouteName={t('Completed')}
      screenOptions={{
        tabBarLabelStyle: {
          fontFamily: 'Poppins',
          fontWeight: '500',
          fontSize: 16,
          letterSpacing: 0.5,
          textTransform: 'none',
        },
        tabBarPressOpacity: 0,
        tabBarPressColor: Colors.PrimaryWhite,
      }}>
      <Tab.Screen name={t('Completed')} component={Completed} />
      <Tab.Screen name={t('Cancelled')} component={Cancelled} />
    </Tab.Navigator>
  );
};

// Completed Booking list
const Completed: React.FC = () => {
  const user = useUser();
  const connection = useConnection();
  const [isLoading, setLoading] = useState<boolean>(true);
  const {t} = useTranslation();
  const [completedBookings, setCompletedBookings] = useState<Booking[]>([]);
  const [refreshing, setRefreshing] = useState(false);

  // Fetch Data From MongoDB
  useFocusEffect(
    useCallback(() => {
      const fetchData = async () => {
        setLoading(true);
        try {
          if (user) {
            const resCompleted = await connection.get(
              `bookings/completed/client/${user._id}`,
            );
            setCompletedBookings(resCompleted.data);
          }
        } catch (error) {
          Alert.alert(
            t('Network Error'),
            t(
              'It seems you are not connected to the internet. Please check your connection and try again.',
            ),
          );
        } finally {
          setLoading(false);
        }
      };
      fetchData();
    }, [connection, t, user]),
  );

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    const fetchData = async () => {
      try {
        if (user) {
          const resCompleted = await connection.get(
            `bookings/completed/client/${user._id}`,
          );
          setCompletedBookings(resCompleted.data);
        }
      } catch (error) {
        Alert.alert(
          t('Network Error'),
          t(
            'It seems you are not connected to the internet. Please check your connection and try again.',
          ),
        );
      } finally {
        setRefreshing(false);
      }
    };
    fetchData();
  }, [connection, t, user]);

  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      showsHorizontalScrollIndicator={false}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }>
      <View className="flex-1 px-5 bg-primaryWhite">
        {/* Completed Bookings Section */}
        <View className="pb-20 mt-5">
          {completedBookings.length === 0 && !isLoading ? (
            <View>
              <Text className="mt-2 text-sm text-center text-primaryGrey">
                {t('no any completed booking')}
              </Text>
            </View>
          ) : (
            <FlatList
              keyExtractor={item => item._id}
              data={completedBookings}
              renderItem={({item}) => <OrderLabel item={item} />}
              showsVerticalScrollIndicator={false}
              scrollEnabled={false}
              ListFooterComponent={
                isLoading ? (
                  <ActivityIndicator
                    size={'small'}
                    color={Colors.PrimaryBlue}
                  />
                ) : null
              }
            />
          )}
        </View>
      </View>
    </ScrollView>
  );
};

// Canceled Booking list
const Cancelled: React.FC = () => {
  const user = useUser();
  const connection = useConnection();
  const [isLoading, setLoading] = useState<boolean>(true);
  const {t} = useTranslation();
  const [cancelledBookings, setCancelledBookings] = useState<Booking[]>([]);
  const [refreshing, setRefreshing] = useState(false);

  // Fetch Data From MongoDB
  useFocusEffect(
    useCallback(() => {
      const fetchData = async () => {
        setLoading(true);
        try {
          if (user) {
            const resCancelled = await connection.get(
              `bookings/cancelled/client/${user._id}`,
            );
            setCancelledBookings(resCancelled.data);
          }
        } catch (error) {
          Alert.alert(
            t('Network Error'),
            t(
              'It seems you are not connected to the internet. Please check your connection and try again.',
            ),
          );
        } finally {
          setLoading(false);
        }
      };
      fetchData();
    }, [connection, t, user]),
  );

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    const fetchData = async () => {
      try {
        if (user) {
          const resCancelled = await connection.get(
            `bookings/cancelled/client/${user._id}`,
          );
          setCancelledBookings(resCancelled.data);
        }
      } catch (error) {
        Alert.alert(
          t('Network Error'),
          t(
            'It seems you are not connected to the internet. Please check your connection and try again.',
          ),
        );
      } finally {
        setRefreshing(false);
      }
    };
    fetchData();
  }, [connection, t, user]);

  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      showsHorizontalScrollIndicator={false}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }>
      <View className="flex-1 px-5 bg-primaryWhite">
        {/* Cancelled Bookings Section */}
        <View className="pb-20 mt-5">
          {cancelledBookings.length === 0 && !isLoading ? (
            <View>
              <Text className="mt-2 text-sm text-center text-primaryGrey">
                {t('no any cancelled booking')}
              </Text>
            </View>
          ) : (
            <FlatList
              keyExtractor={item => item._id}
              data={cancelledBookings}
              renderItem={({item}) => <OrderLabel item={item} />}
              showsVerticalScrollIndicator={false}
              scrollEnabled={false}
              ListFooterComponent={
                isLoading ? (
                  <ActivityIndicator
                    size={'small'}
                    color={Colors.PrimaryBlue}
                  />
                ) : null
              }
            />
          )}
        </View>
      </View>
    </ScrollView>
  );
};
