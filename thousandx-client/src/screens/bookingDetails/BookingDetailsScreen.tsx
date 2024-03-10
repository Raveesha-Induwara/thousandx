import {
  View,
  Text,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import React, {useState} from 'react';
import {Screen, useNav} from '../../navigation/RootNavigation';
import OrdersInfo from '../../data/OrderInfo';

import AntDesign from 'react-native-vector-icons/AntDesign';
import {Colors, FontFamily} from '../../utils/Colors';
import {CustomButton} from '../../components/CustomButton';
import {title} from 'radash';

export const BookingDetailsScreen: Screen<'BookingDetails'> = ({route}) => {
  const navigation = useNav();
  const [order, setOrder] = useState(OrdersInfo);

  /*Screen Navigation functions*/
  const goToTrackSericeScreen = () => {
    navigation.navigate('TrackService', {orderId: order.id});
  };
  const goToOrderInvoiceScreen = () => {
    navigation.navigate('OrderInvoice', {invoiceId: order.invoiceId});
  };

  {
    /* Alert function */
  }
  const alertBeforeCancel = () => {
    Alert.alert('Cancel ?', 'Whole service process will be canceled', [
      {
        text: 'No',
        onPress: () => {
          console.log('presed no');
        },
      },
      {
        text: 'Yes',
        onPress: () => {
          console.log('canceled');
        },
      },
    ]);
  };

  return (
    <SafeAreaView className="flex-1">
      <View className="relative flex-1 p-0">
        {/* profile linked text */}
        <View className="absolute top-0 left-0 right-0 z-10 p-5 mt-5 bg-white">
          <TouchableOpacity>
            <Text className="text-2xl font-bold text-center text-colors-PrimaryBlack">
              {order.businessName}
            </Text>
          </TouchableOpacity>
        </View>

        {/* details view */}

        <View className="flex-1 w-screen p-4 mt-20">
          <ScrollView>
            {/* Initial details label */}
            <View className="flex flex-row rounded-lg shadow-sm bg-colors-PrimaryLightGrey h-fit">
              <View className="p-4 basis-1/2">
                <Text className="mb-0 text-sm font-semibold text-colors-SecondaryGrey">
                  Service
                </Text>
                <Text className="text-base text-colors-PrimaryBlack opacity-80">
                  {order.serviceType}
                </Text>
              </View>

              <View className="p-4 basis-1/2">
                <Text className="mb-0 text-sm font-semibold text-colors-SecondaryGrey">
                  Date
                </Text>
                <Text className="text-base text-colors-PrimaryBlack opacity-80">
                  {order.date}
                </Text>
                <Text className="mt-3 mb-0 text-sm font-semibold text-colors-SecondaryGrey">
                  Time
                </Text>
                <Text className="text-base text-colors-PrimaryBlack opacity-80">
                  {order.time}
                </Text>
                <TouchableOpacity>
                  <Text className="mt-5 font-bold text-colors-PrimaryBlue">
                    Reschedule
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
            {/* Location */}
            {/* My location */}
            <View className="flex w-full p-4 mt-4 rounded-lg shadow-sm bg-colors-PrimaryLightGrey h-fit">
              <View className="flex flex-row justify-between pr-3">
                <Text className="text-base font-semibold text-colors-SecondaryGrey ">
                  Address
                </Text>

                <TouchableOpacity>
                  <AntDesign
                    name="edit"
                    size={22}
                    // Inline Css added Unable to add Tailwind Css
                    // eslint-disable-next-line react-native/no-inline-styles
                    style={{
                      color: Colors.PrimaryBlack,
                      //alignSelf: 'center',
                      fontWeight: 'bold',
                    }}
                  />
                </TouchableOpacity>
              </View>
              <Text className="mt-2 mb-0 text-base text-colors-PrimaryBlack opacity-80">
                {order.MyLocation}
              </Text>
            </View>

            {/* Service provider location */}
            <View className="flex w-full p-4 mt-4 rounded-lg shadow-sm bg-colors-PrimaryLightGrey h-fit">
              <View className="flex-row items-baseline mb-3">
                <Text className="mr-3 text-base font-semibold text-colors-SecondaryGrey">
                  Location
                </Text>
                <Text className="text-sm text-colors-PrimaryBlack">
                  {order.Taskerlocation}
                </Text>
              </View>

              {/* Map */}
              <TouchableOpacity>
                <View className="h-28 bg-slate-400">
                  {/* <MapView
                    className="w-full h-full"
                    initialRegion={{
                      latitude: 37.78825,
                      longitude: -122.4324,
                      latitudeDelta: 0.0922,
                      longitudeDelta: 0.0421,
                    }}
                  /> */}
                </View>
              </TouchableOpacity>

              {/* Buttons to track service and get help */}
              <View className="flex-row justify-between mt-4">
                {/* Need Help? button */}
                <View className="flex-1 opacity-80">
                  <CustomButton
                    text="Need Help?"
                    action={console.log('help')}
                    flag={false}
                  />
                </View>
                {/* Track service button */}
                <View className="flex-1 mx-2 opacity-80">
                  <CustomButton
                    text="Track service"
                    action={goToTrackSericeScreen}
                    flag={false}
                  />
                </View>
              </View>
            </View>
          </ScrollView>
        </View>
        {/* Bottom fixed Buttons */}

        <View className="fixed bottom-0 flex-row justify-between m-0 mx-1 bg-transparent">
          {/*Cancell Booking button */}
          <View className="flex-1 m-1 bg-transparent opacity-70">
            <CustomButton
              text="Cancell Booking"
              action={alertBeforeCancel}
              flag={false}
            />
          </View>
          {/* View invoice button */}
          <View className="flex-1 m-1 bg-transparent ">
            <CustomButton
              text="View invoice"
              action={goToOrderInvoiceScreen}
              flag={true}
            />
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
};
