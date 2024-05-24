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
import {OrderLabel} from '../../components/orderLabel/OrderLabel';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import {useFocusEffect} from '@react-navigation/native';
import {useConnection, useUser} from '@sezenta/react-native-connection';
import {useTranslation} from 'react-i18next';
import {Screen} from '../../navigation/RootNavigation';
import AntDesign from 'react-native-vector-icons/AntDesign';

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
export const BookingsHistoryScreen: Screen<'BookingsHistory'> = ({route}) => {
  const {t} = useTranslation();
  const [completedBookings, setcompletedBookings] = useState<Booking[]>([]);
  const [cancelledBookings, setCancelledBookings] = useState<Booking[]>([]);
  const user = useUser();
  const connection = useConnection();
  const [isLoading, setLoading] = useState<boolean>(true);
  const [refreshing, setRefreshing] = useState(false);

  //fetch Data From MongoDB
  useFocusEffect(
    useCallback(() => {
      const fetchData = async () => {
        //setLoading(true);
        try {
          const resCompleted = await connection.get(
            `bookings/completed/client/${user._id}`,
          );

          const resCancelled = await connection.get(
            `bookings/cancelled/client/${user._id}`,
          );

          setcompletedBookings(resCompleted.data);
          setCancelledBookings(resCancelled.data);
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
        const resCompleted = await connection.get(
          `bookings/completed/client/${user._id}`,
        );

        const resCancelled = await connection.get(
          `bookings/cancelled/client/${user._id}`,
        );

        setcompletedBookings(resCompleted.data);
        setCancelledBookings(resCancelled.data);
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
        <View className="pb-10 mt-5">
          <View className="flex-row items-center mb-2">
            <AntDesign
              name="checkcircleo"
              size={20}
              style={{
                color: 'green',
                alignContent: 'center',
              }}
            />
            <Text className="ml-2 text-base font-semibold text-secondaryBlack">
              Completed
            </Text>
          </View>
          {completedBookings.length === 0 ? (
            <View>
              <Text className="mt-2 text-sm text-center text-primaryGrey">
                {t('no any completed booking')}
              </Text>
            </View>
          ) : (
            <View></View>
          )}
          <FlatList
            //keyExtractor={item => item.id}
            data={completedBookings}
            renderItem={({item}) => <OrderLabel item={item} />}
            showsVerticalScrollIndicator={false}
            scrollEnabled={false}
            refreshing={isLoading}
            onRefresh={() => {
              <ActivityIndicator size={'small'} color={Colors.PrimaryBlue} />;
            }}
          />
        </View>

        <View className="pb-20 ">
          <View className="flex-row items-center mb-2">
            <MaterialIcons
              name="cancel"
              size={22}
              style={{
                color: 'red',
                alignContent: 'center',
              }}
            />
            <Text className="ml-2 text-base font-semibold text-secondaryBlack">
              Cancelled
            </Text>
          </View>
          {cancelledBookings.length === 0 ? (
            <View>
              <Text className="mt-2 text-sm text-center text-primaryGrey">
                {t('no any cancelled booking')}
              </Text>
            </View>
          ) : (
            <View></View>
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
