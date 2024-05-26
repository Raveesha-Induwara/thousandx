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

// Get screen dimension
const screenWidth = Dimensions.get('window').width;

// RPH ans RPW are functions to set responsive width and height
const RPW = (percentage: number) => {
  return (percentage / 100) * screenWidth;
};

export const ExploreScreen: Screen<'Explore'> = ({route}) => {
  const navigation = useNav();
  const user = useUser();
  const connection = useConnection();
  const {getMasterDataValue} = useMasterData();
  const [isLoading, setLoading] = useState(true);
  const [taskerData, setTaskerData] = useState<any>([]);
  const [mainCategory, setMainCategory] = useState<any>(
    route.params.searchText,
  );
  const [subCategory, setSubCategory] = useState<any>();
  const [location, setLocation] = useState<any>('All island');
  const [searchText, setSearchText] = useState<any>(route.params.searchText);
  const searchKeyWords: Array<string> = [
    location !== 'All island' ? getMasterDataValue(location) : 'All island',
    getMasterDataValue(mainCategory),
    subCategory,
  ];

  const searchIcon =
    searchText === '' ? (
      <AntDesign name="search1" size={20} color={Colors.PrimaryBlack} />
    ) : (
      <FontAwesome name="search" size={20} color={Colors.SecondaryBlue} />
    );

  // update input text
  const updateSearch = (text: any) => {
    setSearchText(text);
    setMainCategory(text);
  };

  // Reading stored values from async storage
  const getData = async () => {
    try {
      if (searchText === '') {
        const main = await AsyncStorage.getItem('mainCategory');
        const sub = await AsyncStorage.getItem('subCategory');
        const area = await AsyncStorage.getItem('location');
        main !== null ? setMainCategory(main) : setMainCategory('All');
        sub !== null ? setSubCategory(sub) : setSubCategory('All');
        area !== null ? setLocation(area) : setLocation('All island');
        // console.log('get area -----------', area);
      }
    } catch (e) {
      // error reading value
    }
  };

  // Get service providers profile data from DB
  const fetchDataFromDB = useCallback(() => {
    try {
      const res = connection.get(`tasker/filter/${mainCategory}/${location}`);
      res.then(response => {
        setTaskerData(response.data);
        setLoading(false);
      });
    } catch (e) {
      console.log('Error ', e);
    }
  }, [connection, location, mainCategory]);

  // Fetch data
  useFocusEffect(
    useCallback(() => {
      setLoading(true);
      getData();
      fetchDataFromDB();
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [fetchDataFromDB]),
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
                placeholder="Search"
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
                  navigation.navigate('Service_Filter');
                  setSearchText('');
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
              <View className="h-screen justify-center">
                <ActivityIndicator size={'large'} color={Colors.PrimaryBlack} />
              </View>
            ) : (
              <View>
                {/* Search keywords*/}
                <ScrollView
                  className="my-3 flex-1"
                  horizontal={true}
                  showsHorizontalScrollIndicator={false}>
                  {searchKeyWords.map((item: any) =>
                    searchText === '' &&
                    item !== 'All' &&
                    item !== 'All island' ? (
                      <View className="mr-3 px-4 py-2 bg-secondaryBlue rounded-xl">
                        <Text className="text-primaryWhite">{item}</Text>
                      </View>
                    ) : (
                      <View />
                    ),
                  )}
                </ScrollView>

                <View>
                  {searchText !== '' ? (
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
                    taskerData.map((item: any) => (
                      <View className="my-2">
                        <ServiceCard item={item} />
                      </View>
                    ))
                  ) : (
                    <View className="h-80 justify-center">
                      <Text className="text-base text-primaryGrey self-center">
                        No available service providers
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
