import {
  View,
  TouchableOpacity,
  Image,
  //ImageProps,
  StyleSheet,
  Dimensions,
} from 'react-native';
import {Text} from '../rneui';
import React from 'react';
import {Colors} from '../../utils/Colors';
import EvilIcons from 'react-native-vector-icons/EvilIcons';
import {useNav} from '../../navigation/RootNavigation';
import {useMasterData} from '../../common/MasterData';

interface TaskLabelProps {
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
  acceptedDate: string;
}

// Get screen dimension
const screenWidth = Dimensions.get('window').width;

// RPW is functions to set responsive width
const RPW = (percentage: number) => {
  return (percentage / 100) * screenWidth;
};

export const AcceptedTaskLabel: React.FC<{item: TaskLabelProps}> = ({item}) => {
  // get date of today and yesterday
  var today = new Date();
  var yesterday = new Date();
  yesterday.setDate(today.getDate() - 1);
  const todayDate = today.toISOString().split('T')[0];
  const yesterdayDate = yesterday.toISOString().split('T')[0];
  const navigation = useNav();
  const {getMasterDataValue} = useMasterData();
  const city = getMasterDataValue(item.clientID.homeTown);

  return (
    <TouchableOpacity
      onPress={() => navigation.navigate('TaskDetails', {taskId: item._id})}>
      <View
        className="px-3 py-4 mb-1 border bg-primaryWhite border-primaryGrey"
        style={{marginHorizontal: RPW(6)}}>
        <View className="flex-row items-center">
          {/* Profile Pic & Name */}
          {item.clientID.profilePic ? (
            <Image
              source={{uri: item.clientID.profilePic}}
              style={styles.Image}
            />
          ) : (
            <Image
              source={require('../../assets/app-images/emptyProfile.jpg')}
              style={styles.Image}
            />
          )}

          <View className="ml-5">
            <Text className="text-base font-semibold text-secondaryBlue">
              {item.clientID.firstName} {item.clientID.lastName}
            </Text>
            <Text className="text-xs font-normal text-SecondaryGrey">
              Accepted
              <Text className="ml-2 text-xs font-medium text-SecondaryGrey">
                {' '}
                {todayDate === item.acceptedDate
                  ? 'today'
                  : yesterdayDate === item.acceptedDate
                  ? 'yesterday'
                  : item.acceptedDate}
              </Text>
            </Text>
            <Text className="mt-1 text-sm font-semibold text-SecondaryGrey">
              Job Time:
              <Text className="text-sm font-medium text-SecondaryGrey">
                {' '}
                {item.timeSlot}
              </Text>
            </Text>
          </View>
        </View>

        <View className="mt-2">
          {/* Location & hourly rate */}
          <View className="flex-row items-center mt-2 ml-3">
            {/* Hourly rate */}
            <View className="flex-row basis-1/2">
              <EvilIcons
                name="credit-card"
                size={20}
                color={Colors.PrimaryBlack}
              />
              <Text className="ml-1 text-sm font-normal text-primaryBlack">
                {item.paymentMethod}
              </Text>
            </View>
            {/* Location */}
            <View className="flex-row ml-5">
              <EvilIcons
                name="location"
                size={20}
                color={Colors.PrimaryBlack}
              />
              <Text className="ml-1 text-sm font-normal text-primaryBlack">
                {city}
              </Text>
            </View>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  Image: {
    width: RPW(15),
    height: RPW(15),
    borderRadius: 50,
    resizeMode: 'cover',
  },
});
