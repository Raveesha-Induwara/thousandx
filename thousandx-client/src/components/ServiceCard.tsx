import {
  View,
  TouchableOpacity,
  Image,
  StyleSheet,
  Dimensions,
} from 'react-native';
import {Text} from './rneui';
import React from 'react';
import {Colors} from '../utils/Colors';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import EvilIcons from 'react-native-vector-icons/EvilIcons';
import {useNav} from '../navigation/RootNavigation';
import {useMasterData} from '../common/MasterData';

interface ServiceCardProps {
  taskerID: string;
  firstName: string;
  lastName: string;
  subServiceCategory: string;
  profilePic: string;
  homeTown: string;
  averageRate: number;
  noOfReviews: number;
}

// Get screen dimension
const screenWidth = Dimensions.get('window').width;

// RPW is functions to set responsive width
const RPW = (percentage: number) => {
  return (percentage / 100) * screenWidth;
};

export const ServiceCard: React.FC<{item: ServiceCardProps}> = ({item}) => {
  const navigation = useNav();
  const {getMasterDataValue} = useMasterData();
  const city = getMasterDataValue(item.homeTown);

  return (
    <TouchableOpacity
      onPress={() =>
        navigation.navigate('TaskerProfile', {taskerID: item.taskerID})
      }>
      <View className="mb-1 py-4 px-3 bg-primaryWhite border border-primaryGrey">
        <View className="flex-row">
          {item.profilePic === undefined ? (
            <Image
              source={require('../assets/app-images/emptyProfile.jpg')}
              style={styles.Image}
            />
          ) : (
            <Image source={{uri: item.profilePic}} style={styles.Image} />
          )}
          <View className="ml-5">
            <Text className="mt-1 text-sm text-primaryBlack font-medium">
              {item.firstName} {item.lastName}
            </Text>
            <Text className="text-sm text-secondaryBlue font-normal">
              {item.subServiceCategory}
            </Text>
          </View>
        </View>

        <View className="mt-2">
          {/* Reviews & Rating */}
          <View className="mt-2 ml-3 flex-row">
            <View className="flex-row items-center">
              <FontAwesome name="star" size={18} color={Colors.PrimaryYellow} />
              <Text className="ml-2 text-sm font-medium text-primaryYellow">
                {item.averageRate}
              </Text>
            </View>
            <Text className="ml-10 text-sm font-semibold text-SecondaryGrey">
              {item.noOfReviews}
              <Text className="text-SecondaryGrey"> Reviews</Text>
            </Text>
          </View>

          {/* Location & hourly rate */}
          <View className="mt-2 ml-3 flex-row items-center">
            {/* Hourly rate */}
            <View className="flex-row basis-1/2">
              <EvilIcons
                name="credit-card"
                size={20}
                color={Colors.PrimaryBlack}
              />
              <Text className="ml-1 text-sm font-normal text-primaryBlack">
                3000 onwards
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
    width: RPW(12),
    height: RPW(12),
    borderRadius: 50,
    resizeMode: 'cover',
  },
});
