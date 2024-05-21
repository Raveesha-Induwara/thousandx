import * as React from 'react';
import {createMaterialTopTabNavigator} from '@react-navigation/material-top-tabs';
import {Colors} from '../../utils/Colors';
import {
  ActivityIndicator,
  Alert,
  FlatList,
  RefreshControl,
  SectionList,
  StatusBar,
  View,
} from 'react-native';
import {ScrollView, Text, Button} from '../../components/rneui';
import {useCallback, useState} from 'react';
import {OrderLabel} from '../../components/orderLabel/orderLabel';
import {SafeAreaView} from 'react-native-safe-area-context';
import {useFocusEffect} from '@react-navigation/native';
import {useConnection, useUser} from '@sezenta/react-native-connection';
import {useTranslation} from 'react-i18next';
import {useNav} from '../../navigation/RootNavigation';

// import {useTranslation} from 'react-i18next';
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

export const BookingsScreen: React.FC = () => {
  const {t} = useTranslation();
  const [acceptedBookings, setAcceptedBookings] = useState<Booking[]>([]);
  const [pendingBookings, setPendingBookings] = useState<Booking[]>([]);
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
          const resAccepted = await connection.get(
            `bookings/ongoing/client/accepted/${user._id}`,
          );

          const resPending = await connection.get(
            `bookings/ongoing/client/pending/${user._id}`,
          );
          setAcceptedBookings(resAccepted.data);
          setPendingBookings(resPending.data);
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
        const resAccepted = await connection.get(
          `bookings/ongoing/client/accepted/${user._id}`,
        );

        const resPending = await connection.get(
          `bookings/ongoing/client/pending/${user._id}`,
        );
        setAcceptedBookings(resAccepted.data);
        setPendingBookings(resPending.data);
        setRefreshing(false);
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
        {/* Upcoming Bookings section */}
        <View className="pb-10 mt-5">
          <View className="flex-row items-center justify-between mb-2">
            <Text className="text-base font-semibold text-secondaryBlack">
              Upcoming
            </Text>

            {/* History view button */}
            <Button
              title={t('History')}
              onPress={() => {
                navigation.navigate('BookingsHistory');
              }}
              size="sm"
              secondary
            />
          </View>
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
            keyExtractor={item => item._id}
            data={acceptedBookings}
            renderItem={({item}) => <OrderLabel item={item} />}
            showsVerticalScrollIndicator={false}
            scrollEnabled={false}
            refreshing={isLoading}
            onRefresh={() => {
              <ActivityIndicator size={'small'} color={Colors.PrimaryBlue} />;
            }}
          />
        </View>

        {/* Pending Booking Section */}
        <View className="pb-20 ">
          <Text className="mb-2 text-base font-semibold text-secondaryBlack">
            Pending
          </Text>
          {pendingBookings.length === 0 && isLoading == false ? (
            <View>
              <Text className="mt-2 text-sm text-center text-primaryGrey">
                {t('no any pending booking')}
              </Text>
            </View>
          ) : (
            <View></View>
          )}
          <FlatList
            keyExtractor={(item: any) => item._id}
            data={pendingBookings}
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
