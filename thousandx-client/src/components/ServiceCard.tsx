import {
  View,
  Text,
  TouchableOpacity,
  Image,
  ImageProps,
  StyleSheet,
  Dimensions,
} from 'react-native';
import {Screen, useNav} from '../navigation/RootNavigation';
import React from 'react';
import {Colors} from '../utils/Colors';
import FontAwesome from 'react-native-vector-icons/FontAwesome';

interface ServiceCardProps {
  id: string;
  category: string;
  image_link: ImageProps;
  average_rating: string;
  no_of_reviews: string;
}



// Get screen dimension
const screenHeight = Dimensions.get('window').height;
const screenWidth = Dimensions.get('window').width;

// RPH ans RPW are functions to set responsive width and height
const RPH = (percentage: number) => {
  return (percentage / 100) * screenHeight;
};
const RPW = (percentage: number) => {
  return (percentage / 100) * screenWidth;
};

export const ServiceCard: React.FC<ServiceCardProps> = ({
  category,
  image_link,
  average_rating,
  no_of_reviews,
}) => {
  const navigation = useNav();

const gotoTaskerProfilescreen = () => {
  navigation.navigate('TaskerProfile');
}

  return (
    <View className="mb-1 flex-row py-4 px-3 bg-primaryLightGrey rounded-xl shadow">
      <View className="mt-1">
        <Image source={image_link} style={styles.Image} />
      </View>

      <View className="ml-5">
        <View>
          <Text className="mt-1 text-base text-primaryBlack font-bold">
            KC Electricians
          </Text>
          <Text className="text-sm font-extrabold">{category}</Text>
          <View className="mt-1 flex-row items-center">
            <FontAwesome name="star" size={20} color={Colors.PrimaryYellow} />
            <Text className="ml-2 text-sm font-extrabold text-black">
              {average_rating}
            </Text>
          </View>
          <Text className="mt-1 text-sm font-extrabold">
            {no_of_reviews}
            <Text> Reviews</Text>
          </Text>
        </View>

        <View className="mt-3">
          <TouchableOpacity onPress={gotoTaskerProfilescreen}>
            <View className="py-3 w-40 bg-primaryYellow rounded-lg items-center">
              <Text className="font-extrabold text-primaryBlack">
                View profile
              </Text>
            </View>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  Image: {
    width: RPW(40),
    height: RPH(15),
    borderRadius: 10,
    resizeMode: 'cover',
  },
});
