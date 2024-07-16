import {View, TouchableOpacity, Image, Linking, StyleSheet} from 'react-native';
import React from 'react';
import {Text} from '../rneui';
import {useNav} from '../../navigation/RootNavigation';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Feather from 'react-native-vector-icons/Feather';
import {Colors} from '../../utils/Colors';
import {useMasterData} from '../../common/MasterData';

// interface for bookings' data set
interface Booking {
  _id: string;
  bookingID: string;
  taskerID?: {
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

//orderLabel component
export const OrderLabel: React.FC<{item: Booking}> = ({item}) => {
  const navigation = useNav();
  const {getMasterDataValue} = useMasterData();

  return (
    <TouchableOpacity
      onPress={() => {
        if (item.status === 'ongoing') {
          navigation.navigate('BookingDetails', {bookingId: item._id});
        } else if (item.status === 'completed') {
          navigation.navigate('CompletedBookingDetails', {bookingId: item._id});
        }
      }}>
      <View className="p-4 mx-2 my-2 border border-gray-400 rounded-md shadow-sm">
        <View className="flex-row ">
          <View className="px-2 basis-1/6">
            {item.isAccepted ? (
              <Feather
                name="user-check"
                size={24}
                style={{
                  color: Colors.SecondaryBlue,
                  alignContent: 'center',
                }}
              />
            ) : (
              <AntDesign
                name="questioncircleo"
                size={24}
                style={{
                  color: Colors.SecondaryBlue,
                  alignContent: 'center',
                }}
              />
            )}
          </View>

          {/* Booking Details */}
          <View className="justify-center text-left basis-5/6">
            <Text className="text-base font-semibold text-secondaryBlack">
              {' '}
              {getMasterDataValue(item.taskerID?.serviceCategory)},{' '}
              {getMasterDataValue(item.taskerID?.subServiceCategory)}
            </Text>
            <Text className="text-[13px] text-primaryGrey">
              {' '}
              {item.timeSlot}, {item.scheduledDate}{' '}
            </Text>

            <Text className="-mt-1 text-[13px]  text-SecondaryGreen">
              {' '}
              Booking id: {item.bookingID}
            </Text>
          </View>

          {/* Booking Cost */}
          <View className="flex-row items-center justify-center" />
        </View>

        <View className="flex-row mt-2">
          {/* Tasker Detail Label */}
          <View className="items-center justify-center p-2 basis-1/6">
            {/* tasker profile photo  */}
            {item.taskerID?.profilePic ? (
              <Image
                source={{uri: item.taskerID?.profilePic}}
                style={{
                  width: '100%',
                  height: 'auto',
                  aspectRatio: 1,
                  borderRadius: 40,
                }}
              />
            ) : (
              <Image
                source={require('../../assets/app-images/emptyProfile.jpg')}
                className="w-10 h-10 rounded-full"
                style={styles.Image}
              />
            )}
          </View>

          <View className="justify-center text-left ">
            <Text className="text-sm  mb-[5px] text-SecondaryGrey">
              {' '}
              {item.taskerID?.firstName} {item.taskerID?.lastName}
            </Text>

            {/* Tasker Ratings */}
            <Text className="text-sm">
              <AntDesign
                name="star"
                size={14}
                style={{
                  width: 18,
                  height: 18,
                  color: Colors.PrimaryYellow,
                  alignContent: 'center',
                }}
              />
              <Text className="font-bold text-yellow-500">
                {' '}
                {item.taskerID?.averageRate}{' '}
              </Text>
              <Text className="text-xs ">
                ({item.taskerID?.noOfReviews} Reviews)
              </Text>
            </Text>
          </View>

          {/* Contact icons */}
          <View className="flex flex-row-reverse items-center flex-grow">
            <TouchableOpacity
              className="m-2 "
              onPress={() => {
                let phone = String(item.taskerID?.phone);
                let formattedPhoneNumber = `tel:${phone}`;
                Linking.openURL(formattedPhoneNumber);
              }}>
              <AntDesign
                name="phone"
                size={22}
                style={{color: Colors.SecondaryBlue}}
              />
            </TouchableOpacity>
            <TouchableOpacity
              className="m-2 mr-3"
              onPress={() => {
                if (item.taskerID?.phone) {
                  navigation.navigate('ChatScreen', {
                    phone: item.taskerID.phone,
                    name:
                      `${item.taskerID.firstName}` +
                      ' ' +
                      ` ${
                        item.taskerID.lastName
                          ? `${item.taskerID.lastName}`
                          : ''
                      }`,
                    imageUrl: item.taskerID?.profilePic,
                  });
                }
              }}>
              <AntDesign
                name="message1"
                size={22}
                style={{color: Colors.SecondaryBlue}}
              />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  Image: {
    borderWidth: 1,
    borderColor: 'gray',
  },
});
