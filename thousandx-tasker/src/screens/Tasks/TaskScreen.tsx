import * as React from 'react';
import {Colors} from '../../utils/Colors';
import {
  ActivityIndicator,
  Alert,
  FlatList,
  RefreshControl,
  View,
} from 'react-native';
import {useCallback, useState} from 'react';
import {TaskLabel} from '../../components/task-label/TaskLabel';
import {useFocusEffect} from '@react-navigation/native';
import {useConnection, useUser} from '@sezenta/react-native-connection';
import {useTranslation} from 'react-i18next';
import {Button, ScrollView, Text} from '../../components/rneui';
import {useNav} from '../../navigation/RootNavigation';

interface task {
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
}

export const TaskScreen = () => {
  const {t} = useTranslation();
  const [bookingRequests, setBookingRequests] = useState<task[]>([]);
  const [acceptedBookings, setAcceptedBookings] = useState<task[]>([]);
  const user = useUser();
  const connection = useConnection();
  const [isLoading, setLoading] = useState<boolean>(true);
  const [refreshing, setRefreshing] = useState(false);

  const navigation = useNav();

  //fetch Data From MongoDB
  useFocusEffect(
    useCallback(() => {
      const fetchData = async () => {
        //setLoading(true);
        try {
          const requestedBookings = await connection.get(
            `bookings/ongoing/tasker/requested/${user._id}`,
          );

          const acceptedBookings = await connection.get(
            `bookings/ongoing/tasker/accepted/${user._id}`,
          );

          setBookingRequests(requestedBookings.data);
          setAcceptedBookings(acceptedBookings.data);
          setLoading(false);
        } catch (error) {
          console.log('Error', error);
          Alert.alert('Error', 'Something went wrong');
        }
        // finally {
        //   setLoading(false);
        // }
      };
      fetchData();
    }, [connection, user._id]),
  );

  //Refreshing the screen
  const onRefresh = useCallback(() => {
    setRefreshing(true);
    const fetchData = async () => {
      try {
        const requestedBookings = await connection.get(
          `bookings/ongoing/tasker/requested/${user._id}`,
        );

        const acceptedBookings = await connection.get(
          `bookings/ongoing/tasker/accepted/${user._id}`,
        );

        setBookingRequests(requestedBookings.data);
        setAcceptedBookings(acceptedBookings.data);
        setLoading(false);
      } catch (error) {
        console.log('Error', error);
        Alert.alert('Error', 'Something went wrong');
      }
      // finally {
      //   setLoading(false);
      // }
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
        {/*  Bookings  request section */}
        <View className="pb-10 mt-5">
          <View className="flex-row items-center justify-between mb-2">
            <Text className="text-base font-semibold text-secondaryBlack">
              Requests
            </Text>

            {/* History view button */}
            <Button
              title={t('History')}
              onPress={() => {
                navigation.navigate('TaskHistory');
              }}
              size="sm"
              error
            />
          </View>
          {bookingRequests.length === 0 && isLoading == false ? (
            <View>
              <Text className="mt-2 text-sm text-center text-primaryGrey">
                {t('no any booking request')}
              </Text>
            </View>
          ) : (
            <View></View>
          )}
          <FlatList
            keyExtractor={item => item._id}
            data={bookingRequests}
            renderItem={({item}) => <TaskLabel item={item} />}
            showsVerticalScrollIndicator={false}
            scrollEnabled={false}
            refreshing={isLoading}
            onRefresh={() => {
              <ActivityIndicator size={'small'} color={Colors.PrimaryBlue} />;
            }}
          />
        </View>

        {/* Accepted Booking Section */}
        <View className="pb-20 ">
          <Text className="mb-2 text-base font-semibold text-secondaryBlack">
            Upcoming
          </Text>
          {acceptedBookings.length === 0 && isLoading == false ? (
            <View>
              <Text className="mt-2 text-sm text-center text-primaryGrey">
                {t('no any accepted booking')}
              </Text>
            </View>
          ) : (
            <View></View>
          )}
          <FlatList
            keyExtractor={(item: any) => item._id}
            data={acceptedBookings}
            renderItem={({item}) => <TaskLabel item={item} />}
            showsVerticalScrollIndicator={false}
            scrollEnabled={false}
            refreshing={refreshing}
          />
        </View>
      </View>
    </ScrollView>
  );
};
