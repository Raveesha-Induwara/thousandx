import {
  View,
  Text,
  TouchableOpacity,
  Image,
  //ImageProps,
  StyleSheet,
  Dimensions,
} from 'react-native';
import React from 'react';
import {Colors} from '../utils/Colors';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import EvilIcons from 'react-native-vector-icons/EvilIcons';

interface ServiceCardProps {
  name: string;
  subCategory: string;
  //image_link: ImageProps;
  homeTown: string;
  average_rating: string;
  no_of_reviews: string;
}

// Get screen dimension
const screenWidth = Dimensions.get('window').width;

// RPW is functions to set responsive width
const RPW = (percentage: number) => {
  return (percentage / 100) * screenWidth;
};

export const ServiceCard: React.FC<ServiceCardProps> = ({
  name,
  subCategory,
  //image_link,
  homeTown,
  average_rating,
  no_of_reviews,
}) => {
  return (
    <TouchableOpacity>
      <View className="mb-1 py-4 px-3 bg-primaryWhite rounded-xl shadow">
        <View className="flex-row">
          <Image
            source={require('../assets/app-images/emptyProfile.jpg')}
            style={styles.Image}
          />
          <View className="ml-5">
            <Text className="mt-1 text-base text-primaryBlack font-bold">
              {name}
            </Text>
            <Text className="text-base font-extrabold">{subCategory}</Text>
          </View>
        </View>

        <View className="mt-2">
          {/* Reviews & Rating */}
          <View className="mt-2 ml-5 flex-row">
            <View className="flex-row">
              <FontAwesome name="star" size={20} color={Colors.PrimaryYellow} />
              <Text className="ml-2 text-sm font-extrabold text-black">
                {average_rating}
              </Text>
            </View>
            <Text className="ml-10 text-base font-extrabold text-SecondaryGrey">
              {no_of_reviews}
              <Text> Reviews</Text>
            </Text>
          </View>

          {/* Location & hourly rate */}
          <View className="mt-2 ml-5 flex-row">
            {/* Hourly rate */}
            <View className="flex-row">
              <EvilIcons
                name="credit-card"
                size={25}
                color={Colors.PrimaryBlack}
              />
              <Text className="ml-2 text-base font-semibold text-primaryBlack">
                onwards
              </Text>
            </View>
            {/* Location */}
            <View className="flex-row ml-5 items-center">
              <EvilIcons
                name="location"
                size={25}
                color={Colors.PrimaryBlack}
              />
              <Text className="ml-2 text-base font-semibold text-primaryBlack">
                {homeTown}
              </Text>
            </View>
          </View>

          {/* <View className="mt-3">
          <TouchableOpacity>
            <View className="py-3 w-40 bg-primaryYellow rounded-lg items-center">
              <Text className="font-extrabold text-primaryBlack">
                View profile
              </Text>
            </View>
          </TouchableOpacity>
        </View> */}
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
