import {View, Text, TouchableOpacity, Image} from 'react-native';
import React from 'react';
import {useNav} from '../../navigation/RootNavigation';
import AntDesign from 'react-native-vector-icons/AntDesign';
import {Colors} from '../../utils/Colors';
import {useTranslation} from 'react-i18next';

// interface for bookings' data set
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
    rating: number;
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
}

//orderLabel component
export const OrderLabel: React.FC<{item: Booking}> = ({item}) => {
  let TextColor: string;
  const navigation = useNav();
  const {t} = useTranslation();

  //change color of date in details label
  switch (item.status) {
    case 'ongoing':
      TextColor = 'green';
      break;
    case 'cancelled':
      TextColor = 'red';
      break;
    case 'completed':
      TextColor = 'blue';
      break;
    default:
      TextColor = 'gray';
      break;
  }

  return (
    <TouchableOpacity
      onPress={() => {
        navigation.navigate('BookingDetails', {bookingId: item._id});
      }}>
      <View className="flex-row p-5 mx-5 my-3 border bg-primaryWhite border-secondaryBlue">
        {/* tasker profile photo container */}

        <View className="bg-center bg-contain basis-1/3">
          {item.taskerID.profilePic ? (
            <Image
              source={{uri: item.taskerID.profilePic}}
              style={{width: 80, height: 80, borderRadius: 40}}
            />
          ) : (
            <Image
              source={require('../../assets/app-images/emptyProfile.jpg')}
              style={{width: 80, height: 80, borderRadius: 40}}
            />
          )}
        </View>

        {/* Booking details label */}
        <View className="text-left basis-2/3">
          <Text className="mb-[5px]">
            <AntDesign
              name="user"
              size={18}
              style={{
                width: 18,
                height: 18,
                color: Colors.PrimaryGrey,
                alignContent: 'center',
              }}
            />
            <Text className="text-base font-bold text-secondaryBlue">
              {' '}
              {item.taskerID.firstName} {item.taskerID.lastName}
            </Text>
          </Text>
          <Text className="mb-[2px] text-sm ">
            {t('Service Type')}: {item.taskerID.serviceCategory}
          </Text>
          <Text className="mb-[2px] text-sm ">
            {t('Status')}: {item.status}
          </Text>
          <Text className="mb-[2px] text-sm">
            <AntDesign
              name="calendar"
              size={18}
              style={{
                width: 18,
                height: 18,
                color: Colors.PrimaryBlue,
                alignContent: 'center',
              }}
            />
            <Text style={{color: TextColor, fontWeight: '700'}}>
              {' '}
              {item.scheduledDate}
            </Text>
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};
