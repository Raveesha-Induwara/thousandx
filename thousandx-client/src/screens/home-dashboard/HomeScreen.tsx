import {
  View,
  Text,
  TouchableOpacity,
  StatusBar,
  FlatList,
  Dimensions,
  BackHandler,
} from 'react-native';

import React, {useEffect, useState} from 'react';

import {useNav} from '../../navigation/RootNavigation';

import {useTranslation} from 'react-i18next';

import {ScrollView} from '../../components/rneui';

import FontAwesome6 from 'react-native-vector-icons/FontAwesome6';

import FontAwesome from 'react-native-vector-icons/FontAwesome';

import {Colors} from '../../utils/Colors';

import {SafeAreaView} from 'react-native-safe-area-context';

import {ServiceCard} from '../../components/ServiceCard';

import {SearchBarComponent} from '../../components/Searchbar';

import {useBottomTabBarHeight} from '@react-navigation/bottom-tabs';

import {CardSlider} from '../../components/CardSlider';

import axios from 'axios';

import {useFocusEffect} from '@react-navigation/native';

// Get screen dimension

const screenWidth = Dimensions.get('window').width;

const RPW = (percentage: number) => {
  return (percentage / 100) * screenWidth;
};

// Change the service card data set according to category state

const getServicesList = (category: string, data: any) => {
  if (category === '') {
    return data;
  } else {
    let serviceList: Array<object> = data.filter(
      (item: any) => item.serviceCategory === category,
    );

    return serviceList;
  }
};

export const HomeScreen = ({}) => {
  const navigation = useNav();

  const {t} = useTranslation();

  const tabBarHeight = useBottomTabBarHeight();

  const [category, setCategory] = useState('');

  const [categoryData, setCategoryData] = useState(null);

  const [servicesCardList, setServicesCardList] = useState();

  const [serviceProviderData, setServiceProviderData] = useState(null);

  // Rerender the services according to the selected category

  useEffect(() => {
    setServicesCardList(getServicesList(category, serviceProviderData));
  }, [category, serviceProviderData]);

  // Get main categories from DB through api call

  useEffect(() => {
    axios

      .get('http://10.0.2.2:3000/dev/api/v1/service-category')

      .then(response => {
        setCategoryData(response.data);
      })

      .catch(err => console.error(err));
  }, []);

  // Get service providers profile data from DB

  useEffect(() => {
    axios

      .get('http://10.0.2.2:3000/dev/api/v1/service_provider')

      .then(response => {
        setServiceProviderData(response.data);
      })

      .catch(err => console.error(err));
  }, []);

  // Back handler function

  // Stop Going back from Home to Login

  const handlerBackPress = () => {
    BackHandler.exitApp();

    return true;
  };

  useFocusEffect(() => {
    BackHandler.addEventListener('hardwareBackPress', handlerBackPress);

    return () => {
      BackHandler.removeEventListener('hardwareBackPress', handlerBackPress);
    };
  });

  // Category items render method

  const _renderCategories = ({item}: any) => {
    return (
      <View className="mr-4">
        <TouchableOpacity
          className="items-center"
          onPress={() => {
            setCategory(item.category);
          }}>
          <View
            className="w-20 py-4 px-4 items-center justify-items-center rounded-xl"
            style={
              item.category === category
                ? {backgroundColor: Colors.PrimaryGrey}
                : {backgroundColor: Colors.PrimaryLightGrey}
            }>
            <FontAwesome6
              name={item.iconName}
              size={35}
              color={
                item.category === category
                  ? Colors.PrimaryBlack
                  : Colors.PrimaryBlue
              }
            />
          </View>

          <Text className="mt-1 text-sm font-semibold text-primaryBlack">
            {item.category}
          </Text>
        </TouchableOpacity>
      </View>
    );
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
            <TouchableOpacity
              onPress={() => {
                navigation.navigate('Notification');
              }}>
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

          <TouchableOpacity
            onPress={() => {
              navigation.navigate('Explore', {
                mainCategory: 'All',

                subCategory: 'All',
              });
            }}>
            {/* Call the search bar component */}

            <SearchBarComponent />
          </TouchableOpacity>
        </View>

        {/* Offers Scroller */}

        <Text
          className="mt-10 text-lg font-bold text-primaryBlack"
          style={{marginHorizontal: RPW(6)}}>
          Special offers
        </Text>

        {/* Call the Offer card FlatList custom component */}

        <CardSlider />

        {/* Categories Scroller */}

        <Text
          className="text-lg font-bold text-primaryBlack"
          style={{marginHorizontal: RPW(6)}}>
          Categories
        </Text>

        <FlatList
          className="mt-4"
          style={{marginHorizontal: RPW(6)}}
          horizontal={true}
          showsHorizontalScrollIndicator={false}
          data={categoryData}
          keyExtractor={item => item.category_id.toString()}
          renderItem={_renderCategories}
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
          data={servicesCardList}
          style={{marginBottom: tabBarHeight + 20, marginHorizontal: RPW(6)}}
          renderItem={({item}) => {
            return (
              <View className="mt-4">
                <ServiceCard
                  name={item.name}
                  subCategory={item.subServiceCategory}
                  //image_link={item.imageLink}
                  average_rating={item.rating}
                  no_of_reviews={item.noOfReviews}
                  homeTown={''}
                />
              </View>
            );
          }}
          keyExtractor={item => item._id}
          extraData={servicesCardList}
        />
      </ScrollView>
    </SafeAreaView>
  );
};
