import {
  View,
  TouchableOpacity,
  StatusBar,
  Dimensions,
  BackHandler,
  FlatList,
  ScrollView,
  ActivityIndicator,
  RefreshControl,
} from 'react-native';
import React, {useCallback, useEffect, useState} from 'react';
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
import {useConnection, useUser} from '@sezenta/react-native-connection';
import classNames from 'classnames';
import {Text} from '../../components/rneui';
import {useMasterData} from '../../common/MasterData';
import messaging from '@react-native-firebase/messaging';

// Get screen dimension
const screenWidth = Dimensions.get('window').width;
const RPW = (percentage: number) => {
  return (percentage / 100) * screenWidth;
};

export const HomeScreen = ({}) => {
  const navigation = useNav();
  const {t} = useTranslation();
  const user = useUser();
  const connection = useConnection();
  const {getMasterDataValue} = useMasterData();
  const tabBarHeight = useBottomTabBarHeight();
  const [isLoading, setLoading] = useState<boolean>(true);
  const [category, setCategory] = useState('All');
  const [categoryData, setCategoryData] = useState<Array<Object>>();
  const [taskerList, setTaskerList] = useState<Array<object>>([]);
  const [taskerData, setTaskerData] = useState<Array<object>>([]);
  const [address, setAddress] = useState<Array<string>>([]);
  const [refreshing, setRefreshing] = useState<boolean>(false);

  // Get main service category data set from DB
  const fetchMainCategory = useCallback(async () => {
    try {
      const res = connection.get('master-data/all-id/42');
      res.then(response => {
        setCategoryData(response.data);
      });
    } catch (e) {
      console.log('Error ', e);
    }
  }, [connection]);

  // Get service providers profile data from DB
  const fetchTaskers = useCallback(async () => {
    try {
      const res = connection.get('tasker');
      res.then(response => {
        setTaskerData(response.data);
      });
    } catch (e) {
      console.log('Error ', e);
    }
  }, [connection]);

  // Get client address
  const fetchAddress = useCallback(async () => {
    try {
      if (user) {
        const res = connection.get(`client/address/${user._id}`);
        res.then(response => {
          setAddress(response.data[0]);
        });
      }
    } catch (e) {
      console.log('Error ', e);
    } finally {
      setTimeout(() => {
        setLoading(false);
      }, 2000);
    }
  }, [connection, user]);

  //Requests the user's permission to receive notifications
  async function requestUserPermission(): Promise<void> {
    const authStatus = await messaging().requestPermission();
    const enabled =
      authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
      authStatus === messaging.AuthorizationStatus.PROVISIONAL;

    if (enabled) {
      console.log('Authorization status:', authStatus);
    }
  }

  //Retrieves the FCM token for the device
  const getToken = async () => {
    const token = await messaging().getToken();
    await connection.post(
      'notification/fcm-token/',
      JSON.stringify({userID: user._id, fcmToken: token}),
    );
  };

  useEffect(() => {
    fetchMainCategory();
    fetchTaskers();
    fetchAddress();
    requestUserPermission();
    getToken();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fetchAddress, fetchMainCategory, fetchTaskers]);

  // Update service providers data set according to category state
  useEffect(() => {
    if (category === 'All') {
      setTaskerList(taskerData);
    } else {
      let serviceList: Array<object> = taskerData.filter(
        (item: any) => getMasterDataValue(item.serviceCategory) === category,
      );
      setTaskerList(serviceList);
    }
  }, [category, getMasterDataValue, taskerData]);

  //Refreshing the screen
  const onRefresh = useCallback(() => {
    setRefreshing(true);
    fetchAddress();
    fetchMainCategory();
    fetchTaskers();

    setTimeout(() => {
      setRefreshing(false);
    }, 2000);
  }, [fetchAddress, fetchMainCategory, fetchTaskers]);

  // Back handler function
  // Stop Going back from Home to Login
  const handlerBackPress = () => {
    if (user) {
      BackHandler.exitApp();
      return true;
    }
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
            setCategory(getMasterDataValue(item._id));
          }}>
          <View
            className={classNames(
              'w-15 py-3 px-3 items-center justify-items-center rounded-xl bg-primaryLightGrey',
            )}>
            <FontAwesome6
              name={
                getMasterDataValue(item._id) === 'Technicians' ||
                getMasterDataValue(item._id) === 'කාර්මික සේවා'
                  ? 'screwdriver-wrench'
                  : getMasterDataValue(item._id) === 'Vehicle' ||
                    getMasterDataValue(item._id) === 'වාහන සේවා'
                  ? 'car'
                  : getMasterDataValue(item._id) === 'IT' ||
                    getMasterDataValue(item._id) === 'තොරතුරු තාක්ෂණ සේවා'
                  ? 'computer'
                  : getMasterDataValue(item._id) === 'Professional' ||
                    getMasterDataValue(item._id) === 'වෘත්තියමය සේවා'
                  ? 'user-tie'
                  : getMasterDataValue(item._id) === 'Personalized' ||
                    getMasterDataValue(item._id) === 'පුද්ගලික සේවා'
                  ? 'user-nurse'
                  : getMasterDataValue(item._id) === 'House' ||
                    getMasterDataValue(item._id) === 'නිවාස සේවා'
                  ? 'paint-roller'
                  : 'camera'
              }
              size={30}
              color={
                getMasterDataValue(item._id) === category
                  ? Colors.PrimaryGrey
                  : Colors.SecondaryBlue
              }
            />
          </View>

          <Text className="mt-1 text-xs font-normal text-primaryBlack">
            {getMasterDataValue(item._id)}
          </Text>
        </TouchableOpacity>
      </View>
    );
  };

  if (isLoading) {
    return (
      <View className="items-center justify-center flex-1 bg-white">
        <ActivityIndicator size="large" color={Colors.PrimaryBlue} />
        <Text className="mt-2 text-primaryBlue">{t('Loading...')}</Text>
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
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }>
          {/* Header bar */}
          <View
            className="flex-row items-center justify-between px-8 pt-8 pb-5 bg-secondaryBlue"
            style={{paddingHorizontal: RPW(6)}}>
            <View className="flex-0.9">
              <TouchableOpacity>
                <View className="flex-row items-center">
                  <View className="mr-2">
                    <FontAwesome6
                      name="location-dot"
                      size={25}
                      color={Colors.PrimaryYellow}
                    />
                  </View>

                  <View>
                    {/* <Text className="pr-2 text-base font-medium text-white">
                      Kottawa
                    </Text> */}
                    <Text className="text-sm font-medium text-white">
                      {address}
                    </Text>
                  </View>
                </View>
              </TouchableOpacity>
            </View>

            <View className="float-right">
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
            className="text-base font-medium mt-7 text-primaryBlack"
            style={{marginHorizontal: RPW(6)}}>
            {t('Hello, What needs you?')}
          </Text>

          {/* Search bar */}
          <View className="flex-grow mt-4" style={{marginHorizontal: RPW(6)}}>
            {/* Call the search bar component */}
            <SearchBarComponent />
          </View>

          {/* Offers Scroller */}
          <Text
            className="mt-5 text-base font-medium text-primaryBlack"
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
                className="items-center mt-4"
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
                  {t('All Categories')}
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
                keyExtractor={(item: any) => item._id}
                renderItem={_renderCategories}
              />
            </View>
          </ScrollView>

          {/* Service Card */}
          <Text
            className="mt-8 mb-4 text-base font-medium text-primaryBlack"
            style={{marginHorizontal: RPW(6)}}>
            {category === 'All'
              ? t('All Categories')
              : category + ' ' + t('Category')}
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
