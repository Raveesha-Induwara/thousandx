import * as React from 'react';
import {Colors} from '../../utils/Colors';
import {
  ActivityIndicator,
  Alert,
  FlatList,
  RefreshControl,
  View,
} from 'react-native';
import {ScrollView, Text, Button} from '../../components/rneui';
import {useCallback, useState, useEffect} from 'react';
import {OrderLabel} from '../../components/orderLabel/OrderLabel';
import {useFocusEffect, useNavigation} from '@react-navigation/native';
import {useConnection, useUser} from '@sezenta/react-native-connection';
import {useTranslation} from 'react-i18next';
import {useNav} from '../../navigation/RootNavigation';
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
  createdAt: string;
  updatedAt: string;
}

export const BookingsScreen: React.FC = () => {
  const {t} = useTranslation();
  const navigation = useNav();
  const headerNavigation = useNavigation();

  useEffect(() => {
    headerNavigation.setOptions({
      headerTitle: () => (
        <View className="flex-row items-center justify-end w-full">
          <View className="my-2">
            {/* History view button */}
            <Button
              title={t('History')}
              onPress={() => {
                navigation.navigate('BookingsHistory');
              }}
              size="sm"
            />
          </View>
        </View>
      ),
    });
  }, [headerNavigation, navigation, t]);

  return (
    <Tab.Navigator
      initialRouteName="Ongoing"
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
      <Tab.Screen name={t('Ongoing')} component={Ongoing} />
      <Tab.Screen name={t('Pending')} component={Pending} />
    </Tab.Navigator>
  );
};

// Ongoing Booking List (Accepted)
const Ongoing: React.FC = () => {
  const user = useUser();
  const connection = useConnection();
  const [isLoading, setLoading] = useState<boolean>(true);
  const {t} = useTranslation();
  const [acceptedBookings, setAcceptedBookings] = useState<Booking[]>([]);
  const [refreshing, setRefreshing] = useState(false);

  // Fetch Data From MongoDB
  useFocusEffect(
    useCallback(() => {
      const fetchData = async () => {
        setLoading(true);
        try {
          if (user) {
            const resAccepted = await connection.get(
              `bookings/ongoing/client/accepted/${user._id}`,
            );
            // Sorting the data based on the scheduled date
            const sortedData = resAccepted.data.sort(
              (a: Booking, b: Booking) =>
                new Date(a.scheduledDate).getTime() -
                new Date(b.scheduledDate).getTime(),
            );
            setAcceptedBookings(sortedData);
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
          const resAccepted = await connection.get(
            `bookings/ongoing/client/accepted/${user._id}`,
          );
          //sorting the data based on the scheduled date
          const sortedData = resAccepted.data.sort(
            (a: Booking, b: Booking) =>
              new Date(a.scheduledDate).getTime() -
              new Date(b.scheduledDate).getTime(),
          );
          setAcceptedBookings(sortedData);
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
        {/* Upcoming Bookings section */}
        <View className="pb-20 mt-5">
          {acceptedBookings.length === 0 && !isLoading ? (
            <View>
              <Text className="mt-2 text-sm text-center text-primaryGrey">
                {t('no any accepted booking')}
              </Text>
            </View>
          ) : (
            <FlatList
              keyExtractor={item => item._id}
              data={acceptedBookings}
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

// Pending Booking list (Not Accepted)
const Pending: React.FC = () => {
  const user = useUser();
  const connection = useConnection();
  const [isLoading, setLoading] = useState<boolean>(true);
  const {t} = useTranslation();
  const [pendingBookings, setPendingBookings] = useState<Booking[]>([]);
  const [refreshing, setRefreshing] = useState(false);

  // Fetch Data From MongoDB
  useFocusEffect(
    useCallback(() => {
      const fetchData = async () => {
        setLoading(true);
        try {
          if (user) {
            const resPending = await connection.get(
              `bookings/ongoing/client/pending/${user._id}`,
            );
            //sorting the data based on the created date
            const sortedBookings = resPending.data.sort(
              (a: Booking, b: Booking) =>
                new Date(b.createdAt).getTime() -
                new Date(a.createdAt).getTime(),
            );
            setPendingBookings(sortedBookings);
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
          const resPending = await connection.get(
            `bookings/ongoing/client/pending/${user._id}`,
          );
          //sorting the data based on the created date
          const sortedBookings = resPending.data.sort(
            (a: Booking, b: Booking) =>
              new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
          );
          setPendingBookings(sortedBookings);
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
        {/* Pending Booking Section */}
        <View className="pb-20 mt-5">
          {pendingBookings.length === 0 && !isLoading ? (
            <View>
              <Text className="mt-2 text-sm text-center text-primaryGrey">
                {t('no any pending booking')}
              </Text>
            </View>
          ) : (
            <FlatList
              keyExtractor={(item: any) => item._id}
              data={pendingBookings}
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
