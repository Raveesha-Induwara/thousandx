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
import {TaskLabel} from '../../components/task-label/TaskLabel';
import {useFocusEffect, useNavigation} from '@react-navigation/native';
import {useConnection, useUser} from '@sezenta/react-native-connection';
import {useTranslation} from 'react-i18next';
import {useNav} from '../../navigation/RootNavigation';
import {createMaterialTopTabNavigator} from '@react-navigation/material-top-tabs';

const Tab = createMaterialTopTabNavigator();

// interface for bookings' data set
interface Task {
  _id: string;
  bookingID: string;
  taskerID: string;
  clientID: {
    _id: string;
    phone: string;
    status: string;
    address: [string];
    district: string;
    homeTown: string;
    profilePic: string;
    email: string;
    firstName: string;
    lastName: string;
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

export const TaskScreen: React.FC = () => {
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
                navigation.navigate('TaskHistory');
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
      <Tab.Screen name={t('New Requests')} component={Requests} />
    </Tab.Navigator>
  );
};

// Ongoing Booking List (Accepted)
const Ongoing: React.FC = () => {
  const user = useUser();
  const connection = useConnection();
  const [isLoading, setLoading] = useState<boolean>(true);
  const {t} = useTranslation();
  const [acceptedBookings, setAcceptedBookings] = useState<Task[]>([]);
  const [refreshing, setRefreshing] = useState(false);

  // Fetch Data From MongoDB
  useFocusEffect(
    useCallback(() => {
      const fetchData = async () => {
        setLoading(true);
        try {
          if (user) {
            const resAccepted = await connection.get(
              `bookings/ongoing/tasker/accepted/${user._id}`,
            );
            const sortedData = resAccepted.data.sort(
              (a: Task, b: Task) =>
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
            `bookings/ongoing/tasker/accepted/${user._id}`,
          );

          //sort by booking scheduled date
          const sortedData = resAccepted.data.sort(
            (a: Task, b: Task) =>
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
              renderItem={({item}) => <TaskLabel item={item} />}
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
const Requests: React.FC = () => {
  const user = useUser();
  const connection = useConnection();
  const [isLoading, setLoading] = useState<boolean>(true);
  const {t} = useTranslation();
  const [bookingRequests, setBookingRequests] = useState<Task[]>([]);
  const [refreshing, setRefreshing] = useState(false);

  // Fetch Data From MongoDB
  useFocusEffect(
    useCallback(() => {
      const fetchData = async () => {
        setLoading(true);
        try {
          if (user) {
            const requestedBookings = await connection.get(
              `bookings/ongoing/tasker/requested/${user._id}`,
            );

            // Sort the data by booking created date
            const sortedBookings = requestedBookings.data.sort(
              (a: Task, b: Task) =>
                new Date(b.createdAt).getTime() -
                new Date(a.createdAt).getTime(),
            );
            setBookingRequests(sortedBookings);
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
          const requestedBookings = await connection.get(
            `bookings/ongoing/tasker/requested/${user._id}`,
          );

          // Sort the data by booking created date
          const sortedBookings = requestedBookings.data.sort(
            (a: Task, b: Task) =>
              new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
          );
          setBookingRequests(sortedBookings);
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
          {bookingRequests.length === 0 && !isLoading ? (
            <View>
              <Text className="mt-2 text-sm text-center text-primaryGrey">
                {t('no any pending booking')}
              </Text>
            </View>
          ) : (
            <FlatList
              keyExtractor={(item: any) => item._id}
              data={bookingRequests}
              renderItem={({item}) => <TaskLabel item={item} />}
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
