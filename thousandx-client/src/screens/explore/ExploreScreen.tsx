import {
  View,
  Text,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
  FlatList,
  Dimensions,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import {ScrollView} from '../../components/rneui';
import {useNav} from '../../navigation/RootNavigation';
import {Colors} from '../../utils/Colors';
import FontAwesome6 from 'react-native-vector-icons/FontAwesome6';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import {SearchBarComponent} from '../../components/Searchbar';
import {ServiceCard} from '../../components/ServiceCard';
import axios from 'axios';

// Get screen dimension
const screenWidth = Dimensions.get('window').width;

// RPH ans RPW are functions to set responsive width and height
const RPW = (percentage: number) => {
  return (percentage / 100) * screenWidth;
};

export const ExploreScreen = () => {
  const navigation = useNav();
  const [serviceProviderData, setServiceProviderData] = useState(null);

  // Get service providers profile data from DB
  useEffect(() => {
    axios
      .get('http://10.0.2.2:3000/dev/api/v1/service_provider')
      .then(response => {
        setServiceProviderData(response.data);
      })
      .catch(err => console.error(err));
  }, []);

  return (
    <SafeAreaView className="flex-1">
      <StatusBar backgroundColor={Colors.PrimaryWhite} />
      <ScrollView className="flex-grow" showsVerticalScrollIndicator={false}>
        <View className="my-5" style={{marginHorizontal: RPW(6)}}>
          <View className="flex-row pt-10 items-center justify-between">
            <TouchableOpacity
              onPress={() => {
                navigation.goBack();
              }}>
              <FontAwesome6
                name="angle-left"
                size={35}
                color={Colors.PrimaryBlack}
              />
            </TouchableOpacity>
            <TouchableOpacity className="flex-row items-center">
              <FontAwesome6
                name="location-dot"
                size={25}
                color={Colors.PrimaryYellow}
              />
              <Text className="mx-2 text-lg text-primaryBlue font-extrabold">
                Kottawa
              </Text>
              <FontAwesome
                name="angle-down"
                size={40}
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
            <Text className="text-primaryBlack font-bold text-lg">
              Result for{'  '}
              <Text className="text-primaryBlue">"Home services"</Text>
            </Text>
            <Text className="text-primaryBlue font-bold text-sm">
              15 Founds
            </Text>
          </View>

          <FlatList
            showsVerticalScrollIndicator={false}
            data={serviceProviderData}
            keyExtractor={item => item._id}
            renderItem={({item}) => {
              return (
                <View className="mt-4">
                  <ServiceCard
                    name={item.name}
                    subCategory={item.subServiceCategory}
                    //image_link={item.imageLink}
                    homeTown={item.homeTown}
                    average_rating={item.rating}
                    no_of_reviews={item.noOfReviews}
                  />
                </View>
              );
            }}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
