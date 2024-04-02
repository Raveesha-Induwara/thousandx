import {
  View,
  Text,
  TouchableOpacity,
  Dimensions,
  StatusBar,
  SafeAreaView,
  StyleSheet,
  FlatList,
  ActivityIndicator,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import {Colors} from '../../utils/Colors';
import FontAwesome6 from 'react-native-vector-icons/FontAwesome6';
import {useNav} from '../../navigation/RootNavigation';
//import {useTranslation} from 'react-i18next';
import {Header} from '../../components/HeaderNav';
import {Button} from '../../components/rneui';
import {useConnection} from '@sezenta/react-native-connection';
import classNames from 'classnames';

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
  //const {t} = useTranslation();
  const connection = useConnection();
  const [isLoading, setIsLoading] = useState(true);
  const [loading, setLoading] = useState<boolean>(false);
  const [mainCategory, setMainCategory] = useState('Technicians');
  const [subCategory, setSubCategory] = useState('All');
  const [categoryData, setCategoryData] = useState(null);
  const [subCategoryData, setSubCategoryData] = useState(null);

  // Get main categories from DB through api call
  useEffect(() => {
    try {
      const res = connection.get('service-category');
      res.then(response => {
        setCategoryData(response.data);
      });
    } catch (e) {
      console.log('Error ', e);
    }
  }, [connection]);

  // Get sub categories from DB through api call
  useEffect(() => {
    try {
      const res = connection.get(`service-category/${mainCategory}`);
      res.then(response => {
        setSubCategoryData(response.data);
        setIsLoading(false);
      });
    } catch (e) {
      console.log('Error ', e);
    }
  }, [connection, mainCategory]);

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
            className={classNames(
              'w-15 py-4 px-4 items-center justify-items-center rounded-full',
              {'bg-secondaryBlue': item.category === mainCategory},
              {
                'bg-primaryWhite': item.category !== mainCategory,
              },
            )}
            // eslint-disable-next-line react-native/no-inline-styles
            style={{
              borderColor: Colors.SecondaryBlue,
              borderWidth: 1,
            }}>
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
                ? {backgroundColor: Colors.SecondaryBlue}
                : {backgroundColor: Colors.PrimaryWhite}
            }>
            {/* Sub category name */}
            <Text
              className="text-lg font-normal"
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

  //
  if (isLoading) {
    return (
      <View className="flex-1 justify-center bg-primaryWhite">
        <ActivityIndicator size={'large'} color={Colors.PrimaryBlack} />
      </View>
    );
  } else {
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
              className="py-1 bg-primaryLightGrey justify-items-center"
              style={{width: RPW(30), height: RPH(76)}}>
              <FlatList
                className="mt-4"
                style={{marginHorizontal: RPW(6)}}
                showsVerticalScrollIndicator={false}
                horizontal={false}
                data={categoryData} // use data set from DB
                keyExtractor={item => item.category_id}
                renderItem={_renderMainCategories}
              />
            </View>

            {/* Right side sub category list */}
            <View
              className="bg-primaryWhite"
              style={{width: RPW(70), height: RPH(76)}}>
              {/* Category Heading */}
              <View className="py-2 bg-primaryLightGrey items-center">
                <Text className="mt-1 text-lg font-normal text-primaryBlack">
                  {mainCategory} Category
                </Text>
              </View>
              {/* Sub service category list */}
              <FlatList
                className="mt-4"
                style={{marginHorizontal: RPW(6)}}
                showsVerticalScrollIndicator={false}
                horizontal={false}
                data={subCategoryData} // use data set from DB
                keyExtractor={(item: any) => item.sub_category_id}
                renderItem={_renderSubCategories}
              />
            </View>
          </View>

          {/* Button Container*/}
          <View
            className="absolute bg-primaryWhite w-full"
            style={styles.ButtonContainer}>
            <Button
              loading={loading}
              title={'Continue'}
              buttonStyle={{
                backgroundColor: Colors.SecondaryBlue,
              }}
              onPress={() => {
                setLoading(true);
                navigation.navigate('Explore', {
                  mainCategory: mainCategory,
                  subCategory: subCategory,
                });
                setLoading(false);
              }}
            />
          </View>
        </View>
      </SafeAreaView>
    );
  }
};

const styles = StyleSheet.create({
  ButtonContainer: {
    paddingHorizontal: RPW(6),
    marginTop: RPH(90),
  },
});
