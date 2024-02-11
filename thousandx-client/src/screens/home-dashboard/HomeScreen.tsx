import {
  View,
  Text,
  TouchableOpacity,
  StatusBar,
  StyleSheet,
  FlatList,
  Image,
} from 'react-native';
import React, {useState} from 'react';
import {useNav} from '../../navigation/RootNavigation';
import {useTranslation} from 'react-i18next';
import {ScrollView} from '../../components/rneui';
import {SearchBar} from '@rneui/themed';
import FontAwesome6 from 'react-native-vector-icons/FontAwesome6';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import {Colors} from '../../utils/Colors';
import {SafeAreaView} from 'react-native-safe-area-context';
import OfferCardImages from '../../data/offerCardData';
import CategoryData from '../../data/categoryData';
import {ServiceCard} from '../../components/ServiceCard';
import ServiceCardDate from '../../data/serviceData';

export const HomeScreen = ({}) => {
  const navigation = useNav();
  const {t} = useTranslation();

  const [search, setSearch] = useState('');
  const updateSearch = (text: string) => {
    setSearch(text);
  };

  const searchIcon = (
    <FontAwesome name="search" size={20} color={Colors.PrimaryBlack} />
  );

  return (
    <SafeAreaView className="flex-1">
      <StatusBar backgroundColor={Colors.PrimaryBlue} />
      <ScrollView
        className="pb-32 flex-grow bg-white"
        showsVerticalScrollIndicator={false}>
        {/* Header bar */}
        <View className="bg-primaryBlue flex-1 flex-row px-8 pt-10 pb-5 items-center justify-items-end">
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
            <TouchableOpacity className="mx-4">
              <FontAwesome name="bell" size={25} color={Colors.PrimaryYellow} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Screen Title */}
        <Text className="mt-7 mx-7 text-lg font-bold text-primaryBlack">
          Hello, What needs you?
        </Text>

        {/* Search bar */}
        <View className="mx-7 mt-4">
          <SearchBar
            placeholder="Search"
            placeholderTextColor={Colors.SecondaryGrey}
            value={search}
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

        {/* Offers Scroller */}
        <Text className="mt-7 mx-7 text-lg font-bold text-primaryBlack">
          Special offers
        </Text>

        <FlatList
          className="mt-4 py-4 bg-primaryLightGrey"
          horizontal
          showsHorizontalScrollIndicator={false}
          data={OfferCardImages}
          renderItem={({item}) => {
            return (
              <Image source={item.imageLink} style={styles.OfferCardImage} />
            );
          }}
        />

        {/* Categories Scroller */}
        <Text className="mt-7 mx-7 text-lg font-bold text-primaryBlack">
          Categories
        </Text>

        <FlatList
          className="mx-7 mt-4"
          horizontal
          showsHorizontalScrollIndicator={false}
          data={CategoryData}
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
                  <Text className="mt-1 text-sm text-black">
                    {item.category}
                  </Text>
                </TouchableOpacity>
              </View>
            );
          }}
        />

        {/* Service Card */}
        <Text className="mt-8 mx-7 text-lg font-bold text-primaryBlack">
          Services
        </Text>

        <FlatList
          showsVerticalScrollIndicator={false}
          data={ServiceCardDate}
          // keyExtractor={item => item.id.toString}
          renderItem={({item}) => {
            return (
              <View className="mx-7 mt-4">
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
  SearchBarContainerStyle: {
    backgroundColor: Colors.PrimaryWhite,
    height: 60,
    borderBottomColor: 'transparent',
    borderTopColor: 'transparent',
  },
  SearchInputText: {
    color: '#000',
    fontSize: 18,
  },
  SearchIcon: {
    marginLeft: 15,
  },
  OfferCardImage: {
    marginHorizontal: 5,
    width: 300,
    height: 200,
    borderRadius: 10,
    resizeMode: 'cover',
  },
});
