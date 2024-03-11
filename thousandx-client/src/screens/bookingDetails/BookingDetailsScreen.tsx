import {
  View,
  Text,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Alert,
  Dimensions,
  StatusBar,
} from 'react-native';
import React, {useState} from 'react';
import {Screen, useNav} from '../../navigation/RootNavigation';
import OrdersInfo from '../../data/OrderInfo';

import AntDesign from 'react-native-vector-icons/AntDesign';
import {Colors, FontFamily} from '../../utils/Colors';
import {CustomButton} from '../../components/CustomButton';
import {title} from 'radash';
import FontAwesome6 from 'react-native-vector-icons/FontAwesome6';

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

  // Get screen dimension
  const screenWidth = Dimensions.get('window').width;

  // RPW is a function to set responsive width
  const RPW = (percentage: number) => {
    return (percentage / 100) * screenWidth;
  };

  {
    /* Alert function */
  }
  const alertBeforeCancel = () => {
    Alert.alert('Cancel?', 'Do you want to cancell this service', [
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
    <SafeAreaView className="flex-1 ">
      <StatusBar
        backgroundColor={Colors.PrimaryWhite}
        barStyle={'dark-content'}
      />
      <View className="flex-1">
        {/* profile linked headerNav */}

        <View className="py-10 shadow-sm rounded-b-3xl">
          <View
            className="flex-row justify-between"
            style={{marginHorizontal: RPW(6)}}>
            <TouchableOpacity onPress={() => navigation.goBack()}>
              <FontAwesome6
                name="angle-left"
                size={35}
                color={Colors.PrimaryBlack}
              />
            </TouchableOpacity>
            <View className="">
              <TouchableOpacity>
                <Text className="text-2xl font-extrabold text-primaryBlack">
                  {order.businessName}
                </Text>
              </TouchableOpacity>
            </View>
            <View />
          </View>
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          showsHorizontalScrollIndicator={false}>
          {/* details view */}

          <View className="flex-grow w-screen p-6 mb-10">
            {/* Initial details label */}
            <View className="flex flex-row bg-white rounded-lg shadow-sm h-fit">
              <View className="p-4 basis-1/2">
                <Text className="mb-0 text-sm font-bold text-primaryGrey">
                  Service
                </Text>
                <Text className="text-base font-semibold text-primaryBlack">
                  {order.serviceType}
                </Text>
              </View>

              <View className="p-4 basis-1/2">
                <Text className="mb-0 text-sm font-bold text-primaryGrey">
                  Date
                </Text>
                <Text className="text-base font-semibold text-primaryBlack">
                  {order.date}
                </Text>
                <Text className="mt-3 mb-0 text-sm font-bold text-primaryGrey">
                  Time
                </Text>
                <Text className="text-base font-semibold text-primaryBlack">
                  {order.time}
                </Text>
                <TouchableOpacity>
                  <View className="justify-center p-1 mt-5 border-[1px] rounded-md border-primaryBlue">
                    <Text className="self-center text-base font-bold text-primaryBlue">
                      Reschedule
                    </Text>
                  </View>
                </TouchableOpacity>
              </View>
            </View>
            {/* Location */}
            {/* My location */}
            <View className="flex w-full p-4 mt-4 bg-white rounded-lg shadow-sm h-fit">
              <View className="flex flex-row justify-between pr-3">
                <Text className="text-sm font-bold text-primaryGrey">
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
              <Text className="mt-2 mb-0 text-base font-semibold text-colors-PrimaryBlack ">
                {order.MyLocation}
              </Text>
            </View>
            {/* Service provider location */}
            <View className="flex w-full p-4 mt-4 bg-white rounded-lg drop-shadow-lg h-fit">
              <View className="flex-row items-baseline mb-3">
                <Text className="mr-3 text-sm font-bold text-colors-PrimaryGrey">
                  Location
                </Text>
                <Text className="text-base font-semibold text-colors-PrimaryBlack">
                  {order.Taskerlocation}
                </Text>
              </View>

              {/* Map */}
              <TouchableOpacity>
                <View className="h-40 bg-green-200">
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
                <View className="flex-1 bg-white ">
                  <CustomButton
                    text="Need Help?"
                    action={console.log('help')}
                    flag={false}
                  />
                </View>
                {/* Track service button */}
                <View className="flex-1 mx-2 bg-white ">
                  <CustomButton
                    text="Track service"
                    action={goToTrackSericeScreen}
                    flag={false}
                  />
                </View>
              </View>
            </View>
          </View>
        </ScrollView>

        {/* Bottom fixed Buttons */}

        <View className="absolute bottom-0 flex-row justify-between m-0 mx-1">
          {/*Cancell Booking button */}
          <View className="flex-1 m-1 bg-transparent">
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
