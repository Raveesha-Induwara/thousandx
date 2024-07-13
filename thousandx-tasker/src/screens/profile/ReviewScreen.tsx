import React, {useEffect} from 'react';
import {
  View,
  StatusBar,
  Dimensions,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import {Image, Text} from '../../components/rneui';
import {useTranslation} from 'react-i18next';
import {Colors} from '../../utils/Colors';
import {createMaterialTopTabNavigator} from '@react-navigation/material-top-tabs';
import {useState} from 'react';
import {StarRatingDisplay} from 'react-native-star-rating-widget';
import {useConnection, useUser} from '@sezenta/react-native-connection';
import {Screen} from '../../navigation/RootNavigation';

interface review {
  _id: string;
  taskerID: string;
  bookingID: string;
  clientID: {
    firstName: string;
    lastName: string;
    profilePic: string;
  };
  comment: string;
  rate: number;
  date: string;
}

// Get screen dimension
const screenHeight = Dimensions.get('window').height;
const screenWidth = Dimensions.get('window').width;

// RPW and RPH are functions to set responsive width and height
const RPH = (percentage: number) => {
  return (percentage / 100) * screenHeight;
};

const RPW = (percentage: number) => {
  return (percentage / 100) * screenWidth;
};

export const ReviewScreen: Screen<'Reviews'> = () => {
  const user = useUser();
  const {t} = useTranslation();
  const connection = useConnection();
  const Tab = createMaterialTopTabNavigator();
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [topReviews, setTopReviews] = useState<Array<object>>([]);
  const [reviewList, setReviewList] = useState<Array<object>>([]);

  //console.log('------------', reviewList);

  const getTopReviews = (data: any) => {
    let reviews = data.filter((item: any) => item.rate >= 4);
    setTopReviews(reviews);
    return reviews;
  };

  // Get reviews list
  useEffect(() => {
    try {
      const res = connection.get(`reviews/${user._id}`);
      res.then(response => {
        setReviewList(response.data);
        getTopReviews(response.data);
      });
    } catch (e) {
      console.log(e);
    } finally {
      setIsLoading(false);
    }
  }, [connection, user._id]);

  const renderReviewList = (list: any) => {
    return (
      <ScrollView
        className="flex-1 h-[100vh] bg-white pt-5 "
        showsVerticalScrollIndicator={false}>
        {list.length === 0 ? (
          <View className="justify-center mt-10">
            <Text className="text-sm text-center">
              {t('No any top reviews')}
            </Text>
          </View>
        ) : (
          list.map((item: review) => (
            <View className="p-5 mb-5 border-b border-black">
              <View className="flex flex-row">
                <Image
                  className="w-10 h-10 rounded-full"
                  source={{
                    uri:
                      item.clientID?.profilePic === undefined
                        ? 'src/assets/app-images/emptyProfile.jpg'
                        : item.clientID.profilePic,
                  }}
                />
                <View className="justify-center ml-4">
                  <Text className="text-sm font-semibold">
                    {item.clientID?.firstName} {item.clientID?.lastName}
                  </Text>
                  <View className="flex flex-row">
                    <Text className="text-sm font-bold text-primaryYellow">
                      {item.rate}
                    </Text>
                    <StarRatingDisplay rating={item.rate} starSize={20} />
                  </View>
                </View>
              </View>
              <Text className="pt-2 text-sm">{item.comment}</Text>
              <View className="flex flex-row justify-between pt-2">
                <Text className="text-xs text-primaryGrey">{item.date}</Text>
              </View>
            </View>
          ))
        )}
      </ScrollView>
    );
  };

  // Render loading indicator while initial data is loading
  if (isLoading) {
    return (
      <View className="items-center justify-center flex-1 bg-white">
        <ActivityIndicator size="large" color={Colors.PrimaryBlue} />
        <Text className="mt-2 text-primaryBlue">{t('Loading...')}</Text>
      </View>
    );
  } else {
    return (
      <View className="flex-1 bg-primaryWhite">
        <StatusBar
          barStyle={'dark-content'}
          backgroundColor={Colors.PrimaryWhite}
        />

        {/* Top Tab Navigator */}
        <View className="flex-1 mt-5" style={{marginHorizontal: RPW(6)}}>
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
            <Tab.Screen
              name={t('Top Reviews')}
              component={() => renderReviewList(topReviews)}
            />
            <Tab.Screen
              name={t('All reviews')}
              component={() => renderReviewList(reviewList)}
            />
          </Tab.Navigator>
        </View>
      </View>
    );
  }
};
