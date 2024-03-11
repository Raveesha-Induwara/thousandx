import {View, Text, TouchableOpacity, Image, ImageProps} from 'react-native';
import React from 'react';
import {useNav} from '../../navigation/RootNavigation';
import AntDesign from 'react-native-vector-icons/AntDesign';
import {Colors} from '../../utils/Colors';

interface Order {
  id: number;
  businessName: string;
  date: string;
  status: string;
  serviceType: string;
  businessProfilePhoto: ImageProps;
}

const orderLabel: React.FC<{item: Order}> = ({item}) => {
  let backgroundColor: string;

  const navigation = useNav();

  switch (item.status) {
    case 'Ongoing':
      backgroundColor = 'green';
      break;
    case 'Cancelled':
      backgroundColor = 'red';
      break;
    case 'Completed':
      backgroundColor = 'blue';
      break;
    default:
      backgroundColor = 'gray';
      break;
  }

  const goToBookingDetailsScreen = () => {
    navigation.navigate('BookingDetails', {id: item.id});
  };
  //console.log(item.businessProfilePhoto);
  return (
    <TouchableOpacity onPress={goToBookingDetailsScreen}>
      <View className="flex-row p-5 my-3 mx-5 rounded-[5px] bg-colors-PrimaryLightGrey shadow-sm">
        <View className="bg-center bg-contain basis-1/3">
          {item.businessProfilePhoto ? (
            <Image
              source={item.businessProfilePhoto}
              style={{width: 80, height: 80, borderRadius: 40}}
            />
          ) : (
            <Image
              source={require('../../assets/Images/emptyProfile.jpg')}
              style={{width: 80, height: 80, borderRadius: 40}}
            />
          )}
        </View>

        <View className="text-left basis-2/3">
          <Text className="mb-[5px]">
            <AntDesign
              name="user"
              size={18}
              // Inline Css added Unable to add Tailwind Css
              // eslint-disable-next-line react-native/no-inline-styles
              style={{
                width: 18,
                height: 18,
                color: Colors.PrimaryGrey,
                alignContent: 'center',
              }}
            />
            <Text className="text-base font-bold text-colors-PrimaryBlue">
              {' '}
              {item.businessName}
            </Text>
          </Text>
          <Text className="mb-[2px] text-sm">
            Service Type: {item.serviceType}
          </Text>
          <Text className="mb-[2px] text-sm">Status: {item.status}</Text>
          <Text className="mb-[2px] text-sm">
            <AntDesign
              name="calendar"
              size={18}
              // Inline Css added Unable to add Tailwind Css
              // eslint-disable-next-line react-native/no-inline-styles
              style={{
                width: 18,
                height: 18,
                color: Colors.PrimaryBlue,
                alignContent: 'center',
              }}
            />
            <Text style={{color: backgroundColor, fontWeight: '700'}}>
              {' '}
              {item.date}
            </Text>
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default orderLabel;
