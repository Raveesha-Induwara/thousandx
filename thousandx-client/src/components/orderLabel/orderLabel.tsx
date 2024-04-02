import {View, Text, TouchableOpacity, Image} from 'react-native';
import React from 'react';
import {useNav} from '../../navigation/RootNavigation';
import AntDesign from 'react-native-vector-icons/AntDesign';
import {Colors} from '../../utils/Colors';

// interface for bookings' data set
interface Booking {
  _id: string;
  clientName: string;
  taskerName: string;
  serviceMainCategory: string;
  serviceSubCategory: string;
  jobDescription: string;
  scheduledDate: string;
  timeSlot: string;
  clientAddress: string;
  status: string;
}

//orderLabel component

const orderLabel: React.FC<{item: Booking}> = ({item}) => {
  let TextColor: string;
  const navigation = useNav();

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

  //navigation function

  const goToBookingDetailsScreen = () => {
    navigation.navigate('BookingDetails', {bookingId: item._id});
  };

  return (
    <TouchableOpacity onPress={goToBookingDetailsScreen}>
      <View className="flex-row p-5 my-3 mx-5 rounded-[5px] bg-primaryWhite shadow-sm">
        {/* tasker profile photo container */}

        <View className="bg-center bg-contain basis-1/3">
          {/* {item.businessProfilePhoto ? (
            <Image
              source={item.businessProfilePhoto}
              style={{width: 80, height: 80, borderRadius: 40}}
            />
          ) : (
          )} */}
          <Image
            source={require('../../assets/app-images/emptyProfile.jpg')}
            // eslint-disable-next-line react-native/no-inline-styles
            style={{width: 80, height: 80, borderRadius: 40}}
          />
        </View>

        {/* Booking details label */}
        <View className="text-left basis-2/3">
          <Text className="mb-[5px]">
            <AntDesign
              name="user"
              size={18}
              // eslint-disable-next-line react-native/no-inline-styles
              style={{
                width: 18,
                height: 18,
                color: Colors.PrimaryGrey,
                alignContent: 'center',
              }}
            />
            <Text className="text-base font-normal text-primaryBlue">
              {' '}
              {item.taskerName}
            </Text>
          </Text>
          <Text className="mb-[2px] text-sm ">
            Service Type: {item.serviceMainCategory}
          </Text>
          <Text className="mb-[2px] text-sm ">Status: {item.status}</Text>
          <Text className="mb-[2px] text-sm">
            <AntDesign
              name="calendar"
              size={18}
              // eslint-disable-next-line react-native/no-inline-styles
              style={{
                width: 18,
                height: 18,
                color: Colors.PrimaryBlue,
                alignContent: 'center',
              }}
            />
            <Text className="font-normal" style={{color: TextColor}}>
              {'  '}
              {item.scheduledDate}
            </Text>
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default orderLabel;
