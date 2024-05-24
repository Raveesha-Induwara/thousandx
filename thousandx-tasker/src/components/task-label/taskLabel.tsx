import {View, TouchableOpacity, Image, Linking} from 'react-native';
import React from 'react';
import {Text} from '../rneui';
import {useNav} from '../../navigation/RootNavigation';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Feather from 'react-native-vector-icons/Feather';
import {Colors} from '../../utils/Colors';
import {useTranslation} from 'react-i18next';
import {useUser} from '@sezenta/react-native-connection';
import {useMasterData} from '../../common/MasterData';

// interface for bookings' data set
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

//orderLabel component
export const TaskLabel: React.FC<{item: task}> = ({item}) => {
  const navigation = useNav();
  const {t} = useTranslation();
  const user = useUser();

  const {getMasterDataValue} = useMasterData();
  const city = getMasterDataValue(item.clientID.homeTown);
  return (
    <TouchableOpacity
      onPress={() => {
        if (item.status === 'ongoing') {
          navigation.navigate('TaskDetails', {taskId: item._id});
        } else if (item.status === 'completed') {
          navigation.navigate('CompletedTaskDetails', {taskId: item._id});
        } else {
          console.log('Cancelled Booking');
        }
      }}>
      <View className="p-4 mx-2 my-2 border border-gray-400 rounded-md shadow-sm">
        <View className="flex-row mt-2">
          {/* client Detail Label */}

          <View className="items-center justify-center p-2 basis-1/6">
            {/* client profile photo  */}

            {item.clientID.profilePic ? (
              <Image
                source={{uri: item.clientID.profilePic}}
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
                style={{width: 80, height: 80, borderRadius: 40}}
              />
            )}
          </View>

          <View className="justify-center text-left ">
            <Text className="text-sm  mb-[5px] text-SecondaryGrey">
              {' '}
              {item.clientID.firstName} {item.clientID.lastName}
            </Text>

            {/* Client HomeTown */}
            <Text className="text-sm">
              <AntDesign
                name="enviromento"
                size={14}
                style={{
                  width: 18,
                  height: 18,
                  color: Colors.SecondaryGreen,
                  alignContent: 'center',
                }}
              />
              <Text className="text-sm font-medium text-primaryGrey">
                {' '}
                {city}{' '}
              </Text>
            </Text>
          </View>

          {/* Contact icons */}
          <View className="flex flex-row-reverse items-center flex-grow">
            <TouchableOpacity
              className="m-2 "
              onPress={() => {
                let phone = String(item.clientID.phone);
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
                navigation.navigate('ChatScreen', {
                  phone: item.clientID.phone,
                });
              }}>
              <AntDesign
                name="message1"
                size={22}
                style={{color: Colors.SecondaryBlue}}
              />
            </TouchableOpacity>
          </View>
        </View>

        <View className="flex-row">
          <View className="px-2 basis-1/6" />

          {/* Booking Details */}
          <View className="justify-center mt-2 text-left basis-5/6">
            {/* <Text className="text-base font-semibold text-secondaryBlack">
              {' '}
              {user.serviceCategory},{user.subServiceCategory}
            </Text> */}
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
      </View>
    </TouchableOpacity>
  );
};
