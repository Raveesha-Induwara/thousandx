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
import {TaskLabel} from '../../components/task-label/TaskLabel';
import {useFocusEffect} from '@react-navigation/native';
import {useConnection, useUser} from '@sezenta/react-native-connection';
import {useTranslation} from 'react-i18next';
import {Screen} from '../../navigation/RootNavigation';
import {createMaterialTopTabNavigator} from '@react-navigation/material-top-tabs';
import {t} from 'i18next';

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

export const TaskHistoryScreen: Screen<'TaskHistory'> = ({}) => {
  //const headerNavigation = useNavigation();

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
  const [completedBookings, setCompletedBookings] = useState<Task[]>([]);
  const [refreshing, setRefreshing] = useState(false);

  // Fetch Data From MongoDB
  useFocusEffect(
    useCallback(() => {
      const fetchData = async () => {
        setLoading(true);
        try {
          const resCompleted = await connection.get(
            `bookings/completed/tasker/${user._id}`,
          );
          //sort by booking scheduled date
          const sortedData = resCompleted.data.sort(
            (a: Task, b: Task) =>
              new Date(a.scheduledDate).getTime() -
              new Date(b.scheduledDate).getTime(),
          );
          setCompletedBookings(sortedData);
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
    }, [connection, t, user._id]),
  );

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    const fetchData = async () => {
      try {
        const resCompleted = await connection.get(
          `bookings/completed/tasker/${user._id}`,
        );
        //sort by booking scheduled date
        const sortedData = resCompleted.data.sort(
          (a: Task, b: Task) =>
            new Date(a.scheduledDate).getTime() -
            new Date(b.scheduledDate).getTime(),
        );
        setCompletedBookings(sortedData);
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
  }, [connection, t, user._id]);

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

// Cancelled Booking list
const Cancelled: React.FC = () => {
  const user = useUser();
  const connection = useConnection();
  const [isLoading, setLoading] = useState<boolean>(true);
  const {t} = useTranslation();
  const [cancelledBookings, setCancelledBookings] = useState<Task[]>([]);
  const [refreshing, setRefreshing] = useState(false);

  // Fetch Data From MongoDB
  useFocusEffect(
    useCallback(() => {
      const fetchData = async () => {
        setLoading(true);
        try {
          if (user) {
            const resCancelled = await connection.get(
              `bookings/cancelled/tasker/${user._id}`,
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
            `bookings/cancelled/tasker/${user._id}`,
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
