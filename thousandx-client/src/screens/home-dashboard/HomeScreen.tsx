import {
  View,
  Text,
  TouchableOpacity,
  StatusBar,
  StyleSheet,
  FlatList,
  Image,
  Dimensions,
} from 'react-native';
import React from 'react';
import {useNav} from '../../navigation/RootNavigation';
import {useTranslation} from 'react-i18next';
import {ScrollView} from '../../components/rneui';
import FontAwesome6 from 'react-native-vector-icons/FontAwesome6';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import {Colors} from '../../utils/Colors';
import {SafeAreaView} from 'react-native-safe-area-context';
import OfferCardImages from '../../data/offerCardData';
import CategoryData from '../../data/categoryData';
import {ServiceCard} from '../../components/ServiceCard';
import ServiceCardDate from '../../data/serviceData';
import {SearchBarComponent} from '../../components/Searchbar';
import {useBottomTabBarHeight} from '@react-navigation/bottom-tabs';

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

export const HomeScreen = ({}) => {
  const navigation = useNav();
  const {t} = useTranslation();
  const tabBarHeight = useBottomTabBarHeight();

  const goToNotificationScreen = () => {
    navigation.navigate('Notification');
  };

  const goToSearchScreen = () => {
    navigation.navigate('Explore');
  };

  return (
    <SafeAreaView className="flex-1">
      <StatusBar
        backgroundColor={Colors.PrimaryBlue}
        barStyle={'light-content'}
      />
      <ScrollView className="flex-grow" showsVerticalScrollIndicator={false}>
        {/* Header bar */}
        <View
          className="bg-primaryBlue flex-1 flex-row px-8 pt-10 pb-5 items-center justify-items-end"
          style={{paddingHorizontal: RPW(6)}}>
          <View className="flex-grow">
            <TouchableOpacity>
              <View className="flex-1 flex-row items-center">
                <View className="pr-2">
                  <FontAwesome6
                    name="location-dot"
                    size={25}
                    color={Colors.PrimaryYellow}
                  />
                </View>
                <View>
                  <View className="flex-row items-center">
                    <Text className="text-base text-white font-extrabold pr-2">
                      Kottawa
                    </Text>
                    <FontAwesome
                      name="angle-down"
                      size={30}
                      color={Colors.PrimaryYellow}
                    />
                  </View>
                  <Text className="text-sm text-white font-bold">
                    456,Hokandara East
                  </Text>
                </View>
              </View>
            </TouchableOpacity>
          </View>

          <View className="flex-row">
            <TouchableOpacity onPress={goToNotificationScreen}>
              <FontAwesome name="bell" size={25} color={Colors.PrimaryYellow} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Screen Title */}
        <Text
          className="mt-7 text-lg font-bold text-primaryBlack"
          style={{marginHorizontal: RPW(6)}}>
          Hello, What needs you?
        </Text>

        {/* Search bar */}
        <View className="mt-4 flex-grow" style={{marginHorizontal: RPW(6)}}>
          {/* When click the search bar go to new search screen */}
          <TouchableOpacity onPress={goToSearchScreen}>
            {/* Call the search bar component */}
            <SearchBarComponent />
          </TouchableOpacity>
        </View>

        {/* Offers Scroller */}
        <Text
          className="mt-7 text-lg font-bold text-primaryBlack"
          style={{marginHorizontal: RPW(6)}}>
          Special offers
        </Text>

        <FlatList
          className="mt-4 py-4 bg-primaryLightGrey"
          horizontal={true}
          showsHorizontalScrollIndicator={false}
          pagingEnabled={true}
          snapToInterval={screenWidth}
          snapToAlignment="center"
          decelerationRate="normal"
          data={OfferCardImages}
          keyExtractor={item => item.id}
          renderItem={({item}) => {
            return (
              <Image source={item.imageLink} style={styles.OfferCardImage} />
            );
          }}
        />

        {/* Categories Scroller */}
        <Text
          className="mt-7 text-lg font-bold text-primaryBlack"
          style={{marginHorizontal: RPW(6)}}>
          Categories
        </Text>

        <FlatList
          className="mt-4"
          style={{marginHorizontal: RPW(6)}}
          horizontal={true}
          showsHorizontalScrollIndicator={false}
          data={CategoryData}
          keyExtractor={item => item.id.toString()}
          renderItem={({item}) => {
            return (
              <View className="mr-4">
                <TouchableOpacity className="items-center">
                  <View className="w-20 py-4 px-4 bg-primaryLightGrey items-center justify-items-center rounded-xl">
                    <FontAwesome6
                      name={item.iconName}
                      size={35}
                      color={Colors.PrimaryBlue}
                    />
                  </View>
                  <Text className="mt-1 text-sm text-primaryBlack">
                    {item.category}
                  </Text>
                </TouchableOpacity>
              </View>
            );
          }}
        />

        {/* Service Card */}
        <Text
          className="mt-8 text-lg font-bold text-primaryBlack"
          style={{marginHorizontal: RPW(6)}}>
          Services
        </Text>

        <FlatList
          horizontal={false}
          showsVerticalScrollIndicator={false}
          data={ServiceCardDate}
          style={{marginBottom: tabBarHeight + 20, marginHorizontal: RPW(6)}}
          keyExtractor={item => item.id}
          renderItem={({item}) => {
            return (
              <View className="mt-4">
                <ServiceCard
                  id={item.id}
                  category={item.category}
                  image_link={item.imageLink}
                  average_rating={item.average_rating}
                  no_of_reviews={item.no_of_reviews}
                />
              </View>
            );
          }}
        />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  OfferCardImage: {
    marginHorizontal: RPW(5),
    width: RPW(90),
    height: RPH(28),
    borderRadius: 12,
    resizeMode: 'cover',
  },
});
