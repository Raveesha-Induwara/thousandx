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
import React, {useCallback, useEffect, useState} from 'react';
import {Screen, useNav} from '../../navigation/RootNavigation';
import {Colors} from '../../utils/Colors';
import FontAwesome6 from 'react-native-vector-icons/FontAwesome6';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import AntDesign from 'react-native-vector-icons/AntDesign';
import {SearchBar} from '@rneui/themed';
import {ServiceCard} from '../../components/ServiceCard';
import {useConnection} from '@sezenta/react-native-connection';
import {useFocusEffect} from '@react-navigation/native';

// Get screen dimension
const screenWidth = Dimensions.get('window').width;

// RPH ans RPW are functions to set responsive width and height
const RPW = (percentage: number) => {
  return (percentage / 100) * screenWidth;
};

export const ExploreScreen: Screen<'Explore'> = ({route}) => {
  const navigation = useNav();
  const connection = useConnection();
  const [isLoading, setLoading] = useState(true);
  const [taskerData, setTaskerData] = useState<any>([]);
  const [mainCategory, setMainCategory] = useState(route.params.mainCategory);
  //const [subCategory, setSubCategory] = useState(route.params.subCategory);
  const [searchText, setSearchText] = useState(route.params.mainCategory);

  const searchIcon = (
    <AntDesign name="search1" size={20} color={Colors.PrimaryBlack} />
  );

  // update input text
  const updateSearch = (text: any) => {
    setSearchText(text);
    setMainCategory(text);
  };

  useEffect(() => {
    setMainCategory(route.params.mainCategory);
    setSearchText(route.params.mainCategory);
  }, [route.params.mainCategory]);

  // Get service providers profile data from DB
  const fetchDataFromDB = useCallback(() => {
    try {
      const res = connection.get(`tasker/details/${mainCategory}`);
      res.then(response => {
        setTaskerData(response.data);
        console.log(response.data);
        setLoading(false);
      });
    } catch (e) {
      console.log('Error ', e);
    }
  }, [connection, mainCategory]);

  // Fetch data
  useFocusEffect(
    useCallback(() => {
      // setMainCategory(route.params.mainCategory);
      fetchDataFromDB();
    }, [fetchDataFromDB]),
  );

  if (isLoading) {
    return (
      <View className="flex-1 justify-center">
        <ActivityIndicator size={'large'} color={Colors.PrimaryBlack} />
      </View>
    );
  } else {
    return (
      <SafeAreaView className="flex-1">
        <StatusBar backgroundColor={Colors.PrimaryWhite} />
        <ScrollView
          className="flex-grow bg-primaryWhite"
          showsVerticalScrollIndicator={false}>
          <View className="my-5" style={{marginHorizontal: RPW(6)}}>
            <View className="flex-row pt-10 items-center justify-between">
              <TouchableOpacity
                onPress={() => {
                  navigation.navigate('Tab');
                }}>
                <FontAwesome6
                  name="angle-left"
                  size={30}
                  color={Colors.PrimaryBlack}
                />
              </TouchableOpacity>
              <TouchableOpacity className="flex-row items-center">
                <FontAwesome6
                  name="location-dot"
                  size={20}
                  color={Colors.PrimaryYellow}
                />
                <Text className="mx-2 text-base text-primaryBlue font-normal">
                  Kottawa
                </Text>
                <FontAwesome
                  name="angle-down"
                  size={30}
                  color={Colors.PrimaryBlue}
                />
              </TouchableOpacity>
            </View>

            {/* Search bar */}
            <View className="mt-5 flex-grow">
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
              <View className="items-end mr-6 -mt-11">
                <TouchableOpacity
                  onPress={() => {
                    navigation.navigate('Service_Filter');
                  }}>
                  <FontAwesome6
                    name="sliders"
                    size={25}
                    color={Colors.PrimaryGrey}
                  />
                </TouchableOpacity>
              </View>
            </View>

            <View className="flex-row mt-8 mb-5 justify-between items-center">
              <Text className="text-primaryBlack font-normal text-base">
                Result for{' '}
                <Text className="text-primaryBlue font-semibold">
                  {mainCategory}
                </Text>
              </Text>
              <Text className="text-primaryBlue font-normal text-base">
                {taskerData.length} Founds
              </Text>
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
              {taskerData.length !== 0 ? (
                taskerData.map((item: any) => (
                  <View className="my-2">
                    <ServiceCard
                      taskerID={item._id}
                      firstName={item.firstName}
                      lastName={item.lastName}
                      subCategory={item.subServiceCategory}
                      homeTown={item.homeTown}
                      rating={item.rating}
                      noOfReviews={item.noOfReviews}
                    />
                  </View>
                ))
              ) : (
                <View className="mt-5 justify-center">
                  <Text className="text-base text-primaryGrey self-center">
                    No available service providers
                  </Text>
                </View>
              )}
            </ScrollView>
          </View>
        </ScrollView>
      </SafeAreaView>
    );
  }
};

const styles = StyleSheet.create({
  SearchBarContainerStyle: {
    backgroundColor: Colors.PrimaryWhite,
    borderBottomColor: 'transparent',
    borderTopColor: 'transparent',
  },
  SearchInputText: {
    color: Colors.PrimaryBlack,
    fontSize: 18,
  },
  SearchIcon: {
    marginLeft: 15,
  },
});
