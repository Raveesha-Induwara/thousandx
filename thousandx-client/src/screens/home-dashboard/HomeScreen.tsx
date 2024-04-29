import {
  View,
  TouchableOpacity,
  StatusBar,
  Dimensions,
  BackHandler,
  FlatList,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import {useNav} from '../../navigation/RootNavigation';
import {useTranslation} from 'react-i18next';
import FontAwesome6 from 'react-native-vector-icons/FontAwesome6';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import {Colors} from '../../utils/Colors';
import {SafeAreaView} from 'react-native-safe-area-context';
import {ServiceCard} from '../../components/ServiceCard';
import {SearchBarComponent} from '../../components/Searchbar';
import {useBottomTabBarHeight} from '@react-navigation/bottom-tabs';
import {CardSlider} from '../../components/CardSlider';
import {useFocusEffect} from '@react-navigation/native';
import {useConnection} from '@sezenta/react-native-connection';
import classNames from 'classnames';
import {Text} from '../../components/rneui';

// Get screen dimension
const screenWidth = Dimensions.get('window').width;
const RPW = (percentage: number) => {
  return (percentage / 100) * screenWidth;
};

// Change the service card data set according to category state
const getServicesList = (category: string, data: any) => {
  if (category === 'All') {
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
  const connection = useConnection();
  const tabBarHeight = useBottomTabBarHeight();
  const [isLoading, setLoading] = useState<boolean>(true);
  const [category, setCategory] = useState('All');
  const [categoryData, setCategoryData] = useState<any>([]);
  const [taskerList, setTaskerList] = useState<Array<object>>([]);
  const [taskerData, setTaskerData] = useState<Array<object>>([]);

  // Rerender the services according to the selected category
  useEffect(() => {
    setTaskerList(getServicesList(category, taskerData));
  }, [category, taskerData]);

  //Get main categories from DB
  useEffect(() => {
    try {
      const res = connection.get('service-category');
      res.then(response => {
        setCategoryData(response.data);
        setLoading(false);
      });
    } catch (e) {
      console.log('Error ', e);
    }
  }, [connection]);

  // Get service providers profile data from DB
  useEffect(() => {
    try {
      const res = connection.get('tasker');
      res.then(response => {
        setTaskerData(response.data);
      });
    } catch (e) {
      console.log('Error ', e);
    }
  }, [connection]);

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
      <View className="mr-5">
        <TouchableOpacity
          className="items-center"
          onPress={() => {
            setCategory(item.category);
          }}>
          <View
            className={classNames(
              'w-15 py-3 px-3 items-center justify-items-center rounded-xl bg-primaryLightGrey',
            )}>
            <FontAwesome6
              name={item.iconName}
              size={30}
              color={
                item.category === category
                  ? Colors.PrimaryGrey
                  : Colors.SecondaryBlue
              }
            />
          </View>

          <Text className="mt-1 text-xs font-normal text-primaryBlack">
            {item.category}
          </Text>
        </TouchableOpacity>
      </View>
    );
  };

  if (isLoading) {
    return (
      <View className="flex-1 justify-center bg-primaryWhite">
        <ActivityIndicator size={'large'} color={Colors.PrimaryBlack} />
      </View>
    );
  } else {
    return (
      <SafeAreaView className="flex-1 ">
        <StatusBar
          backgroundColor={Colors.SecondaryBlue}
          barStyle={'light-content'}
        />
        <ScrollView
          className="flex-grow bg-primaryWhite"
          showsVerticalScrollIndicator={false}>
          {/* Header bar */}
          <View
            className="bg-secondaryBlue flex-1 flex-row px-8 pt-8 pb-5 items-center justify-items-end"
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
                      <Text className="text-base text-white font-medium pr-2">
                        Kottawa
                      </Text>

                      <FontAwesome
                        name="angle-down"
                        size={30}
                        color={Colors.PrimaryYellow}
                      />
                    </View>

                    <Text className="text-sm text-white font-medium">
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
                <FontAwesome
                  name="bell"
                  size={25}
                  color={Colors.PrimaryYellow}
                />
              </TouchableOpacity>
            </View>
          </View>

          {/* Screen Title */}
          <Text
            className="mt-7 text-base font-medium text-primaryBlack"
            style={{marginHorizontal: RPW(6)}}>
            {t('Hello, What needs you?')}
          </Text>

          {/* Search bar */}
          <View className="mt-4 flex-grow" style={{marginHorizontal: RPW(6)}}>
            {/* When click the search bar go to new search screen */}
            <TouchableOpacity
              onPress={() => {
                navigation.navigate('Explore', {
                  mainCategory: 'All',
                });
              }}>
              {/* Call the search bar component */}
              <SearchBarComponent />
            </TouchableOpacity>
          </View>

          {/* Offers Scroller */}
          <Text
            className="mt-10 text-base font-medium text-primaryBlack"
            style={{marginHorizontal: RPW(6)}}>
            {t('Special offers')}
          </Text>

          {/* Call the Offer card FlatList custom component */}
          <CardSlider />

          {/* Categories Scroller */}
          <Text
            className="text-base font-medium text-primaryBlack"
            style={{marginHorizontal: RPW(6)}}>
            {t('Categories')}
          </Text>

          <ScrollView horizontal={true} showsHorizontalScrollIndicator={false}>
            <View
              className="flex flex-row items-center"
              style={{marginLeft: RPW(6)}}>
              {/* All selection option */}
              <TouchableOpacity
                className="mt-4 items-center"
                onPress={() => setCategory('All')}>
                <View
                  className={
                    'w-15 py-3 px-3 items-center justify-items-center rounded-xl bg-primaryLightGrey'
                  }>
                  <FontAwesome6
                    name={'border-all'}
                    size={30}
                    color={
                      category === 'All'
                        ? Colors.PrimaryGrey
                        : Colors.SecondaryBlue
                    }
                  />
                </View>
                <Text className="mt-1 text-xs font-normal text-primaryBlack">
                  All
                </Text>
              </TouchableOpacity>

              {/* FlatList for render main category item */}
              <FlatList
                className="mt-4"
                style={{marginHorizontal: RPW(6)}}
                horizontal={true}
                scrollEnabled={false}
                showsHorizontalScrollIndicator={false}
                data={categoryData}
                keyExtractor={(item: any) => item.category_id}
                renderItem={_renderCategories}
              />
            </View>
          </ScrollView>

          {/* Service Card */}
          <Text
            className="mt-8 mb-4 text-base font-medium text-primaryBlack"
            style={{marginHorizontal: RPW(6)}}>
            {category === 'All' ? 'All Categories' : category + '  Category'}
          </Text>

          <ScrollView
            showsVerticalScrollIndicator={false}
            style={{marginBottom: tabBarHeight + 20, marginHorizontal: RPW(6)}}>
            {taskerList.map((item: any, index: number) => (
              <View className="mb-4" key={index}>
                <ServiceCard item={item} />
              </View>
            ))}
          </ScrollView>
        </ScrollView>
      </SafeAreaView>
    );
  }
};
