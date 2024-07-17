import {
  View,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
  Dimensions,
  ActivityIndicator,
  ScrollView,
  StyleSheet,
} from 'react-native';
import {Text} from '../../components/rneui';
import React, {useCallback, useState} from 'react';
import {Screen, useNav} from '../../navigation/RootNavigation';
import {Colors} from '../../utils/Colors';
import FontAwesome6 from 'react-native-vector-icons/FontAwesome6';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import AntDesign from 'react-native-vector-icons/AntDesign';
import {SearchBar} from '@rneui/themed';
import {ServiceCard} from '../../components/ServiceCard';
import {useConnection, useUser} from '@sezenta/react-native-connection';
import {useFocusEffect} from '@react-navigation/native';
import {useMasterData} from '../../common/MasterData';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useTranslation} from 'react-i18next';

// Get screen dimension
const screenWidth = Dimensions.get('window').width;

// RPH ans RPW are functions to set responsive width and height
const RPW = (percentage: number) => {
  return (percentage / 100) * screenWidth;
};

export const ExploreScreen: Screen<'Explore'> = ({route}) => {
  const navigation = useNav();
  const user = useUser();
  const {t} = useTranslation();
  const connection = useConnection();
  const {getMasterDataValue} = useMasterData();
  const [isLoading, setLoading] = useState(true);
  const [isTyping, setIsTyping] = useState(false);
  const [taskerData, setTaskerData] = useState<any>([]);
  const [mainCategory, setMainCategory] = useState<any>(
    route.params.searchText,
  );
  const [searchText, setSearchText] = useState<any>(route.params.searchText);
  const [searchKeyWords, setKeyWords] = useState<Array<string>>([]);

  const searchIcon =
    searchText === null ? (
      <AntDesign name="search1" size={20} color={Colors.PrimaryBlack} />
    ) : (
      <FontAwesome name="search" size={20} color={Colors.SecondaryBlue} />
    );

  // update input text
  const updateSearch = (text: any) => {
    setSearchText(text);
    setIsTyping(true);
    setMainCategory(text);
  };

  // Reading stored values from async storage
  const getData = async () => {
    const keyWords: Array<string> = [];
    const main = await AsyncStorage.getItem('mainCategory');
    const sub = await AsyncStorage.getItem('subCategory');
    const area = await AsyncStorage.getItem('location');
    main !== null
      ? (setMainCategory(main), keyWords.push(getMasterDataValue(main)))
      : (setMainCategory('All'), keyWords.push('All Categories'));
    sub !== null && keyWords.push(getMasterDataValue(sub));
    area !== 'All island' &&
      area !== null &&
      keyWords.push(getMasterDataValue(area));
    setKeyWords(keyWords);
  };

  // Get service providers profile data from DB
  const fetchDataFromDB = useCallback(async () => {
    const area = await AsyncStorage.getItem('location');
    try {
      if (searchText !== null && searchText !== 'All' && searchText !== '') {
        const res = connection.get(`tasker/search-by-name/${searchText}`);
        res.then(response => {
          setTaskerData(response.data);
        });
      } else if (mainCategory !== '' && mainCategory !== null) {
        const res = connection.get(`tasker/filter/${mainCategory}/${area}`);
        res.then(response => {
          setTaskerData(response.data);
        });
      }
    } catch (e) {
      console.log('Error ', e);
    } finally {
      setTimeout(() => {
        setLoading(false);
      }, 500);
    }
  }, [connection, mainCategory, searchText]);

  // Fetch data from DB
  useFocusEffect(
    useCallback(() => {
      setLoading(true);
      if (route.params.searchText === null && !isTyping) {
        setSearchText(null);
        getData();
      } else {
        AsyncStorage.setItem('location', 'All island');
      }
      fetchDataFromDB();
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [fetchDataFromDB, route.params.searchText]),
  );

  return (
    <SafeAreaView className="flex-1">
      <StatusBar backgroundColor={Colors.PrimaryWhite} />
      <ScrollView
        className="flex-grow bg-primaryWhite"
        showsVerticalScrollIndicator={false}>
        <View className="my-5" style={{marginHorizontal: RPW(6)}}>
          {/* Top Search bar Section*/}
          <View className="mt-5 flex-row items-center">
            <View className="basis-1/12">
              <TouchableOpacity
                onPress={() => {
                  user === undefined
                    ? navigation.navigate('Welcome')
                    : navigation.navigate('Tab');
                }}>
                <AntDesign
                  name="arrowleft"
                  size={25}
                  color={Colors.PrimaryBlack}
                />
              </TouchableOpacity>
            </View>
            {/* Search bar */}
            <View style={{width: RPW(68)}}>
              <SearchBar
                placeholder={t('Search')}
                placeholderTextColor={Colors.SecondaryGrey}
                value={searchText}
                onChangeText={updateSearch}
                inputMode="text"
                round={true}
                lightTheme={true}
                searchIcon={searchIcon}
                containerStyle={styles.SearchBarContainerStyle}
                inputStyle={styles.SearchInputText}
                leftIconContainerStyle={styles.SearchIcon}
              />
            </View>
            {/* Filter Icon */}
            <View className="p-3 rounded-lg bg-secondaryBlue items-center">
              <TouchableOpacity
                onPress={() => {
                  navigation.navigate('ServiceFilter');
                  setIsTyping(false);
                }}>
                <FontAwesome6
                  name="sliders"
                  size={25}
                  color={Colors.PrimaryWhite}
                />
              </TouchableOpacity>
            </View>
          </View>

          {/* Conditional rendering for filter result render */}
          <View>
            {isLoading ? (
              <View className="h-96 items-center justify-end bg-white">
                <ActivityIndicator size="large" color={Colors.PrimaryBlue} />
                <Text className="mt-2 text-primaryBlue">{t('Loading...')}</Text>
              </View>
            ) : (
              <View>
                {/* Search keywords*/}
                <ScrollView
                  className="my-3 flex-1"
                  horizontal={true}
                  showsHorizontalScrollIndicator={false}>
                  {searchKeyWords.map((item: any, index: number) =>
                    searchText === null ? (
                      <View
                        className="mr-3 px-4 py-2 bg-secondaryBlue rounded-xl"
                        key={index}>
                        <Text className="text-primaryWhite">{item}</Text>
                      </View>
                    ) : (
                      <View key={index} />
                    ),
                  )}
                </ScrollView>

                <View>
                  {searchText !== null ? (
                    <View className="flex-row mb-5 justify-between items-center">
                      <Text className="text-primaryBlack font-normal text-base">
                        Result for{' '}
                        <Text className="text-primaryBlue font-semibold">
                          {searchText}
                        </Text>
                      </Text>
                      <Text className="text-primaryBlue font-normal text-base">
                        {taskerData.length} Founds
                      </Text>
                    </View>
                  ) : (
                    <View />
                  )}
                </View>

                <ScrollView showsVerticalScrollIndicator={false}>
                  {taskerData.length !== 0 ? (
                    taskerData.map((item: any, index: number) => (
                      <View className="my-2" key={index}>
                        <ServiceCard item={item} />
                      </View>
                    ))
                  ) : (
                    <View className="h-80 justify-end">
                      <Text className="text-base text-primaryGrey self-center">
                        {t('No available service providers')}
                      </Text>
                    </View>
                  )}
                </ScrollView>
              </View>
            )}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  SearchBarContainerStyle: {
    backgroundColor: Colors.PrimaryWhite,
    borderBottomColor: 'transparent',
    borderTopColor: 'transparent',
  },
  SearchInputText: {
    height: 50,
    color: Colors.PrimaryBlack,
    fontSize: 18,
  },
  SearchIcon: {
    marginLeft: 15,
  },
});
