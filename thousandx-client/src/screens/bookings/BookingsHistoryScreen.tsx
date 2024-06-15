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
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import {useFocusEffect, useNavigation} from '@react-navigation/native';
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
  const headerNavigation = useNavigation();
  headerNavigation.setOptions({
    headerTitle: () => (
      <View className="flex-row items-center justify-end w-full">
        <View className="my-2"></View>
      </View>
    ),
  });
  return (
    <Tab.Navigator
      initialRouteName="Completed"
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
      <Tab.Screen name="Completed" component={Completed} />
      <Tab.Screen name="Cancelled" component={Cancelled} />
    </Tab.Navigator>
  );
};

//Completed Booking list
const Completed: React.FC = () => {
  const user = useUser();
  const connection = useConnection();
  const [isLoading, setLoading] = useState<boolean>(true);
  const {t} = useTranslation();
  const [completedBookings, setcompletedBookings] = useState<Booking[]>([]);
  const [refreshing, setRefreshing] = useState(false);

  //fetch Data From MongoDB
  useFocusEffect(
    useCallback(() => {
      const fetchData = async () => {
        try {
          const resCompleted = await connection.get(
            `bookings/completed/client/${user._id}`,
          );
          setcompletedBookings(resCompleted.data);
          setRefreshing(false);
        } catch (error) {
          Alert.alert(
            'Network Error',
            'It seems you are not connected to the internet. Please check your connection and try again.',
          );
        }
      };
      fetchData();
    }, [connection, user._id]),
  );

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    const fetchData = async () => {
      try {
        const resCancelled = await connection.get(
          `bookings/cancelled/client/${user._id}`,
        );
        setcompletedBookings(resCancelled.data);
        setRefreshing(false);
      } catch (error) {
        Alert.alert(
          'Network Error',
          'It seems you are not connected to the internet. Please check your connection and try again.',
        );
      }
    };
    fetchData();

    setTimeout(() => {
      setRefreshing(false);
    }, 2000);
  }, [connection, user._id]);

  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      showsHorizontalScrollIndicator={false}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }>
      <View className="flex-1 px-5 bg-primaryWhite">
        {/* Pending Booking Section */}
        <View className="pb-20 mt-5">
          {completedBookings.length === 0 && isLoading === false ? (
            <View>
              <Text className="mt-2 text-sm text-center text-primaryGrey">
                {t('no any pending booking')}
              </Text>
            </View>
          ) : (
            <View />
          )}
          <FlatList
            keyExtractor={(item: any) => item._id}
            data={completedBookings}
            renderItem={({item}) => <OrderLabel item={item} />}
            showsVerticalScrollIndicator={false}
            scrollEnabled={false}
            refreshing={refreshing}
          />
        </View>
      </View>
    </ScrollView>
  );
};

//Cancelled Booking list
const Cancelled: React.FC = () => {
  const user = useUser();
  const connection = useConnection();
  const [isLoading, setLoading] = useState<boolean>(true);
  const {t} = useTranslation();
  const [cancelledBookings, setCancelledBookings] = useState<Booking[]>([]);
  const [refreshing, setRefreshing] = useState(false);

  //fetch Data From MongoDB
  useFocusEffect(
    useCallback(() => {
      const fetchData = async () => {
        try {
          const resCancelled = await connection.get(
            `bookings/cancelled/client/${user._id}`,
          );
          setCancelledBookings(resCancelled.data);
          setRefreshing(false);
        } catch (error) {
          Alert.alert(
            'Network Error',
            'It seems you are not connected to the internet. Please check your connection and try again.',
          );
        }
      };
      fetchData();
    }, [connection, user._id]),
  );

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    const fetchData = async () => {
      try {
        const resCancelled = await connection.get(
          `bookings/cancelled/client/${user._id}`,
        );
        setCancelledBookings(resCancelled.data);
        setRefreshing(false);
      } catch (error) {
        Alert.alert(
          'Network Error',
          'It seems you are not connected to the internet. Please check your connection and try again.',
        );
      }
    };
    fetchData();

    setTimeout(() => {
      setRefreshing(false);
    }, 2000);
  }, [connection, user._id]);

  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      showsHorizontalScrollIndicator={false}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }>
      <View className="flex-1 px-5 bg-primaryWhite">
        {/* Pending Booking Section */}
        <View className="pb-20 mt-5">
          {cancelledBookings.length === 0 && isLoading === false ? (
            <View>
              <Text className="mt-2 text-sm text-center text-primaryGrey">
                {t('no any pending booking')}
              </Text>
            </View>
          ) : (
            <View />
          )}
          <FlatList
            keyExtractor={(item: any) => item._id}
            data={cancelledBookings}
            renderItem={({item}) => <OrderLabel item={item} />}
            showsVerticalScrollIndicator={false}
            scrollEnabled={false}
            refreshing={refreshing}
          />
        </View>
      </View>
    </ScrollView>
  );
};
