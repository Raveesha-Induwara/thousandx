import {
  View,
  Text,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import React, {useState} from 'react';
import {Screen, useNav} from '../../navigation/RootNavigation';
import OrdersInfo from '../../data/OrderInfo';
import MapView, {Marker} from 'react-native-maps';
import {FONT_FAMILY} from '../../../App';
import AntDesign from 'react-native-vector-icons/AntDesign';
import {Colors, FontFamily} from '../../utils/Colors';
import {CustomButton} from '../../components/CustomButton';

export const BookingDetailsScreen: Screen<'BookingDetails'> = ({route}) => {
  const navigation = useNav();
  const [order, setOrder] = useState(OrdersInfo);

  return (
    <SafeAreaView>
      <ScrollView>
        <View className=" bg-colors-PrimaryWhite">
          {/* profile linked text */}

          <TouchableOpacity>
            <Text className="text-2xl font-bold text-center mt-14 text-colors-PrimaryBlue">
              {order.businessName}
            </Text>
          </TouchableOpacity>

          {/* details view */}

          <View className="flex w-screen p-4 mt-5">
            {/* Initial details label */}
            <View className="flex flex-row rounded-lg shadow-sm bg-colors-PrimaryLightGrey h-fit">
              <View className="p-4 basis-1/2">
                <Text className="mb-0 text-sm font-semibold text-colors-SecondaryGrey">
                  Service
                </Text>
                <Text className="text-base font-bold text-colors-PrimaryBlack opacity-80">
                  {order.serviceType}
                </Text>
              </View>

              <View className="p-4 basis-1/2">
                <Text className="mb-0 text-sm font-semibold text-colors-SecondaryGrey">
                  Date
                </Text>
                <Text className="text-base font-bold text-colors-PrimaryBlack opacity-80">
                  {order.date}
                </Text>
                <Text className="mt-3 mb-0 text-sm font-semibold text-colors-SecondaryGrey">
                  Time
                </Text>
                <Text className="text-base font-bold text-colors-PrimaryBlack opacity-80">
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
                <Text className="text-base font-semibold text-colors-SecondaryGrey opacity-8y ">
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
              <Text className="mt-2 mb-0 text-base font-semibold text-colors-PrimaryBlack">
                {order.MyLocation}
              </Text>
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

            {/* Service provider location */}
            <View className="flex w-full p-4 mt-4 rounded-lg shadow-sm bg-colors-PrimaryLightGrey h-fit">
              <View className="flex-row items-baseline mb-3">
                <Text className="mr-3 text-base font-semibold text-colors-SecondaryGrey opacity-8y">
                  Location
                </Text>
                <Text className="text-sm font-semibold text-colors-PrimaryBlack">
                  {order.Taskerlocation}
                </Text>
              </View>
              <TouchableOpacity>
                <View className="h-28 bg-slate-400"></View>
              </TouchableOpacity>
              <View className="flex-row justify-between mt-4">
                <View className="basis-1/2">
                  <CustomButton
                    text="Track service"
                    action={console.log('track')}
                    flag={true}
                  />
                </View>
                <View className="basis-1/3">
                  <CustomButton
                    text="Need Help?"
                    action={console.log('help')}
                    flag={false}
                  />
                </View>
              </View>
            </View>
            <View className="h-32 mt-4 shadow-sm bg-colors-PrimaryLightGrey"></View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
