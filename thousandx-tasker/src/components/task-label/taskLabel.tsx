import {View, Text, TouchableOpacity, Image} from 'react-native';
import React from 'react';
import {useNav} from '../../navigation/RootNavigation';
import AntDesign from 'react-native-vector-icons/AntDesign';
import {Colors} from '../../utils/Colors';
import {useTranslation} from 'react-i18next';

// interface for bookings' data set
interface task {
  _id: string;
  bookingID: string;
  InvoiceID?: string;
  taskerID: string;
  clientID: {
    _id: string;
    phone: string;
    status: string;
    firstName: string;
    lastName: string;
    district: string;
    homeTown: string;
    profilePic: string;
    email: string;
    address: string;
    dob: string;
  };
  jobDescription: string;
  scheduledDate: string;
  timeSlot: string;
  clientAddress: string;
  paymentMethod: string;
  status: string;
  isAccepted: boolean;
}

//orderLabel component
const orderLabel: React.FC<{item: task}> = ({item}) => {
  let TextColor: string;
  let accepted;
  const navigation = useNav();
  const {t} = useTranslation();

  //check task is accepted or not
  if (item.isAccepted === true) {
    accepted = 'Yes';
    TextColor = 'green';
  } else {
    accepted = 'No';
    TextColor = 'red';
  }

  //navigation function

  const goToBookingDetailsScreen = () => {
    navigation.navigate('TaskDetails', {taskId: item._id});
  };

  return (
    <TouchableOpacity onPress={goToBookingDetailsScreen}>
      <View className="flex-row p-5 mx-5 my-3 border bg-primaryWhite">
        {/* tasker profile photo container */}

        <View className="bg-center bg-contain basis-1/3">
          {item.clientID.profilePic ? (
            <Image
              source={{uri: item.clientID.profilePic}}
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
              {''}
              {item.clientID.firstName} {item.clientID.lastName}
            </Text>
          </Text>
          <View>
            <Text className="mb-[2px] text-sm ">
              {t('Accepted')}:
              <Text style={{color: TextColor, fontWeight: '900'}}>
                {'  '}
                {accepted}
              </Text>
            </Text>
          </View>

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
            <Text className="font-semibold"> {item.scheduledDate}</Text>
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default orderLabel;
