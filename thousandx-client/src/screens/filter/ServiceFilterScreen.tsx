import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  StatusBar,
  SafeAreaView,
  StyleSheet,
  FlatList,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import {Colors} from '../../utils/Colors';
import FontAwesome6 from 'react-native-vector-icons/FontAwesome6';
import {useNav} from '../../navigation/RootNavigation';
import {useTranslation} from 'react-i18next';
import {PrimaryButton} from '../../components/PrimaryButton';
import {Header} from '../../components/HeaderNav';
import axios from 'axios';

// Get screen dimension
const screenWidth = Dimensions.get('window').width;
const screenHeight = Dimensions.get('window').height;

// RPW and RPH are functions to set responsive width and height
const RPW = (percentage: number) => {
  return (percentage / 100) * screenWidth;
};
const RPH = (percentage: number) => {
  return (percentage / 100) * screenHeight;
};

export const ServiceFilterScreen = () => {
  const navigation = useNav();
  const {t} = useTranslation();

  const [mainCategory, setMainCategory] = useState('Technicians');
  const [subCategory, setSubCategory] = useState('All');
  const [categoryData, setCategoryData] = useState(null);
  const [subCategoryData, setSubCategoryData] = useState(null);

  // Get main categories from DB through api call
  useEffect(() => {
    axios
      .get('http://10.0.2.2:3000/dev/api/v1/service-category')
      .then(response => {
        setCategoryData(response.data);
      })
      .catch(err => console.error(err));
  }, []);

  // Get sub categories from DB through api call
  useEffect(() => {
    axios
      .get(`http://10.0.2.2:3000/dev/api/v1/service-category/${mainCategory}`)
      .then(response => {
        setSubCategoryData(response.data);
      })
      .catch(err => console.error(err));
  }, [mainCategory]);

  // Main category items render method
  const _renderMainCategories = ({item}: any) => {
    return (
      <View className="mb-5">
        <TouchableOpacity
          className="items-center"
          onPress={() => {
            setMainCategory(item.category);
          }}>
          <View
            className="w-15 py-4 px-4 items-center justify-items-center rounded-full"
            style={
              item.category === mainCategory
                ? {backgroundColor: Colors.PrimaryBlue}
                : {backgroundColor: Colors.PrimaryWhite}
            }>
            <FontAwesome6
              name={item.iconName}
              size={25}
              color={
                item.category === mainCategory
                  ? Colors.PrimaryLightGrey
                  : Colors.PrimaryBlack
              }
            />
          </View>
        </TouchableOpacity>
      </View>
    );
  };

  // Sub category items render method
  const _renderSubCategories = ({item}: any) => {
    return (
      <View className="mb-5">
        <TouchableOpacity
          className="items-center"
          onPress={() => {
            setSubCategory(item.name);
          }}>
          <View
            className="w-11/12 py-2 items-center justify-items-center border-SecondaryGrey rounded-lg border-2"
            style={
              item.name === subCategory
                ? {backgroundColor: Colors.PrimaryBlue}
                : {backgroundColor: Colors.PrimaryLightGrey}
            }>
            {/* Sub category name */}
            <Text
              className="text-lg font-semibold"
              style={
                item.name === subCategory
                  ? {color: Colors.PrimaryWhite}
                  : {color: Colors.PrimaryBlack}
              }>
              {item.name}
            </Text>
          </View>
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <SafeAreaView className="flex-1">
      <StatusBar
        backgroundColor={Colors.PrimaryWhite}
        barStyle={'dark-content'}
      />
      <View className="flex-grow mt-6 bg-primaryWhite">
        {/* Call the custom Header component */}
        <Header title="Search Services" />

        <View className="flex-row -mt-5">
          {/* Left side main service category list */}
          <View
            className="py-1 bg-primaryGrey justify-items-center"
            style={{width: RPW(30), height: RPH(72)}}>
            <ScrollView showsVerticalScrollIndicator={false}>
              <View>
                <FlatList
                  className="mt-4"
                  style={{marginHorizontal: RPW(6)}}
                  showsVerticalScrollIndicator={false}
                  horizontal={false}
                  data={categoryData} // use data set from DB
                  keyExtractor={item => item.category_id.toString()}
                  renderItem={_renderMainCategories}
                />
              </View>
            </ScrollView>
          </View>

          {/* Right side sub category list */}
          <View
            className="bg-primaryWhite"
            style={{width: RPW(70), height: RPH(72)}}>
            {/* Category Heading */}
            <View className="py-2 bg-primaryGrey items-center">
              <Text className="mt-1 text-lg font-bold text-primaryBlack">
                {mainCategory} Category
              </Text>
            </View>
            {/* Sub service category list */}
            <ScrollView showsVerticalScrollIndicator={false}>
              <View>
                <FlatList
                  className="mt-4"
                  style={{marginHorizontal: RPW(6)}}
                  showsVerticalScrollIndicator={false}
                  horizontal={false}
                  data={subCategoryData} // use data set from DB
                  keyExtractor={item => item.sub_category_id.toString()}
                  renderItem={_renderSubCategories}
                />
              </View>
            </ScrollView>
          </View>
        </View>

        {/* Button Container*/}
        <View style={styles.ButtonContainer}>
          {/* Call the custom primary button component */}
          <PrimaryButton
            text="Search"
            action={() => {
              //console.log(mainCategory, ' & ', subCategory);
              navigation.navigate('Explore', {
                mainCategory: mainCategory,
                subCategory: subCategory,
              });
            }}
            flag={true}
          />
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  ButtonContainer: {
    position: 'absolute',
    width: RPW(100),
    paddingHorizontal: RPW(6),
    marginTop: RPH(88),
    backgroundColor: Colors.PrimaryWhite,
  },
  dotView: {
    position: 'absolute',
    width: RPW(100),
    marginTop: RPH(75),
  },
});
