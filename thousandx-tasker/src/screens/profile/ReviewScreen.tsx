import React from 'react';
import {
  View,
  TouchableOpacity,
  StatusBar,
  Dimensions,
  ScrollView,
  Pressable,
} from 'react-native';
import {Image, Text} from '../../components/rneui';
import {useTranslation} from 'react-i18next';
import i18next from 'i18next';
import {Colors} from '../../utils/Colors';
import {createMaterialTopTabNavigator} from '@react-navigation/material-top-tabs';
import {useState} from 'react';
import {ReviewDetails} from '../../data/ReviewDetails';
import Icon from 'react-native-vector-icons/FontAwesome6';
import StarRating, {StarRatingDisplay} from 'react-native-star-rating-widget';

// Get screen dimension
const screenHeight = Dimensions.get('window').height;
const screenWidth = Dimensions.get('window').width;

// RPW and RPH are functions to set responsive width and height
const RPH = (percentage: number) => {
  return (percentage / 100) * screenWidth;
};

const RPW = (percentage: number) => {
  return (percentage / 100) * screenWidth;
};

const ReviewScreen = () => {
  const {t} = useTranslation();

  const changeLanguage = (language: string) => {
    i18next.changeLanguage(language);
  };

  const Tab = createMaterialTopTabNavigator();
  const [topReviews, setTopReviews] = useState([]);

  const getTopReviews = (data: any) => {
    let reviews = data.filter((item: any) => item.rating >= 4);
    //setTopReviews(reviews);
    console.log('Top reviews', reviews);
    return reviews;
  };

  const AboutList = () => {
    return (
      <ScrollView
        className="flex-1 h-[100vh] bg-white pt-5 "
        showsVerticalScrollIndicator={false}>
        {getTopReviews(ReviewDetails).map((item: any) => (
          <View className="border-b border-black mb-5 p-5">
            <View className="flex flex-row space-x-2">
              <Image
                className="h-6 w-6  rounded-full "
                source={item.profilePhoto}
              />
              <Text className="text-sm font-semibold">{item.clientName}</Text>
            </View>
            <View className="pt-2 flex flex-row space-x-1">
              <Text className="text-sm text-primaryYellow font-bold">
                {item.rating}
              </Text>
              <StarRatingDisplay rating={item.rating} starSize={20} />
            </View>
            <Text className="text-sm pt-2">{item.comment}</Text>
            <View className="flex flex-row justify-between pt-2">
              <Text className="text-primaryGrey text-xs">{item.time}</Text>
              <Pressable>
                <Icon name="heart" color={Colors.SecondaryRed} size={20} />
              </Pressable>
            </View>
          </View>
        ))}
      </ScrollView>
    );
  };

  const Reviews = () => {
    return (
      <ScrollView
        className="flex-1 h-[100vh] bg-white pt-5 "
        showsVerticalScrollIndicator={false}>
        {ReviewDetails.map((item: any) => (
          <View className="border-b border-black mb-5 p-5">
            <View className="flex flex-row space-x-2">
              <Image
                className="h-6 w-6  rounded-full "
                source={item.profilePhoto}
              />
              <Text className="text-sm font-semibold">{item.clientName}</Text>
            </View>
            <View className="pt-2 flex flex-row space-x-1">
              <Text className="text-sm text-primaryYellow font-bold">
                {item.rating}
              </Text>
              <StarRatingDisplay rating={item.rating} starSize={20} />
            </View>
            <Text className="text-sm pt-2">{item.comment}</Text>
            <View className="flex flex-row justify-between pt-2">
              <Text className="text-primaryGrey text-xs">{item.time}</Text>
              <Pressable>
                <Icon name="heart" color={Colors.SecondaryRed} size={20} />
              </Pressable>
            </View>
          </View>
        ))}
      </ScrollView>
    );
  };

  return (
    <View className="flex-1 bg-primaryWhite">
      <StatusBar
        barStyle={'dark-content'}
        backgroundColor={Colors.PrimaryWhite}
      />

      {/* Top Tab Navigator */}
      <View className="flex-1 -mt-10 pt-20" style={{marginHorizontal: RPW(5)}}>
        <Tab.Navigator
          initialRouteName={t('About')}
          initialLayout={{width: RPW(100), height: RPH(50)}}
          screenOptions={{
            tabBarActiveTintColor: Colors.SecondaryBlue,
            tabBarLabelStyle: {
              fontSize: 16,
              letterSpacing: 0.5,
              fontWeight: 'bold',
              textTransform: 'none',
            },
            tabBarInactiveTintColor: Colors.PrimaryBlack,
            tabBarStyle: {
              marginTop: 0,
              elevation: 0,
              shadowColor: Colors.PrimaryWhite,
            },

            tabBarItemStyle: {},
            tabBarIndicatorStyle: {height: 1},
            tabBarPressColor: Colors.PrimaryLightGrey,
            tabBarPressOpacity: 0.2,
          }}>
          <Tab.Screen name={t('Top')} component={AboutList} />
          <Tab.Screen name={t('All')} component={Reviews} />
        </Tab.Navigator>
      </View>
    </View>
  );
};

export default ReviewScreen;
