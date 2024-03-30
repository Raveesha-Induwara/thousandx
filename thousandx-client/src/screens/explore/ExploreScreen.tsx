import {
  View,
  Text,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
  Dimensions,
  FlatList,
  ActivityIndicator,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import {Screen, useNav} from '../../navigation/RootNavigation';
import {Colors} from '../../utils/Colors';
import FontAwesome6 from 'react-native-vector-icons/FontAwesome6';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import {SearchBarComponent} from '../../components/Searchbar';
import {ServiceCard} from '../../components/ServiceCard';
import {useConnection} from '@sezenta/react-native-connection';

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
  const [serviceProviderData, setServiceProviderData] = useState<any>([]);
  const [mainCategory, setMainCategory] = useState('All');
  //const [subCategory, setSubCategory] = useState('All');

  // Get selected category from the filter screen
  useEffect(() => {
    setMainCategory(route.params.mainCategory);
    //setSubCategory(route.params.subCategory);
  }, [route.params.mainCategory, route.params.subCategory]);

  // Get service providers profile data from DB
  useEffect(() => {
    try {
      const res = connection.get(`service_provider/${mainCategory}`);
      res.then(response => {
        setServiceProviderData(response.data);
        setLoading(false);
      });
    } catch (e) {
      console.log('Error ', e);
    }
  }, [mainCategory, connection]);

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
        <View className="flex-grow bg-primaryWhite">
          <View className="my-5" style={{marginHorizontal: RPW(6)}}>
            <View className="flex-row pt-10 items-center justify-between">
              <TouchableOpacity
                onPress={() => {
                  navigation.goBack();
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
              {/* Call the search bar component */}
              <SearchBarComponent />
            </View>

            <View className="flex-row mt-8 mb-5 justify-between items-center">
              <Text className="text-primaryBlack font-normal text-base">
                Result for{'  '}
                <Text className="text-primaryBlue font-semibold">
                  {mainCategory}
                </Text>
              </Text>
              <Text className="text-primaryBlue font-normal text-base">
                {serviceProviderData.length} Founds
              </Text>
            </View>

            <View className="mb-72">
              <FlatList
                style={{marginBottom: RPW(90)}}
                showsVerticalScrollIndicator={false}
                data={serviceProviderData}
                keyExtractor={item => item._id}
                renderItem={({item}) => {
                  return (
                    <View className="my-2">
                      <ServiceCard
                        firstName={item.firstName}
                        lastName={item.lastName}
                        subCategory={item.subServiceCategory}
                        homeTown={item.homeTown}
                        rating={item.rating}
                        noOfReviews={item.noOfReviews}
                      />
                    </View>
                  );
                }}
              />
            </View>
          </View>
        </View>
      </SafeAreaView>
    );
  }
};
