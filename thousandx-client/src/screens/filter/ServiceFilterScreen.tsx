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
import {useNav} from '../../navigation/RootNavigation';
import {useTranslation} from 'react-i18next';
import {Header} from '../../components/HeaderNav';
import {Button, CheckBox} from '../../components/rneui';
import {useConnection} from '@sezenta/react-native-connection';
import classNames from 'classnames';
import {useMasterData} from '../../common/MasterData.tsx';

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
  const connection = useConnection();
  const [isLoading, setIsLoading] = useState(true);
  const [loading, setLoading] = useState<boolean>(false);
  const [mainCategory, setMainCategory] = useState('Technicians');
  const [subCategory, setSubCategory] = useState('All');
  const [categoryData, setCategoryData] = useState<Array<Object>>();
  const [subCategoryData, setSubCategoryData] = useState(null);
  const [selected, setSelected] = useState<boolean>(false);
  const {getMasterDataType} = useMasterData();

  // Get main category list from master data
  useEffect(() => {
    const data = getMasterDataType('Main Service Category');
    const array: Array<Object> = [];
    Object.values(data).forEach(values => {
      array.push(values);
    });
    setCategoryData(array);
  }, [getMasterDataType]);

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
          onPress={() => {
            setMainCategory(item.name);
          }}>
          <View
            className={classNames(
              'py-2 px-2 items-center justify-items-center bg-primaryLightGrey rounded-md',
              {'bg-secondaryBlue': item.name === mainCategory},
            )}>
            {/* Main category name */}
            <Text
              className={classNames('text-lg font-semibold text-primaryGrey', {
                'text-primaryWhite': item.name === mainCategory,
              })}>
              {item.name}
            </Text>
          </View>
        </TouchableOpacity>
      </View>
    );
  };

  // Sub category items render method
  const _renderSubCategories = ({item}: any) => {
    return (
      <TouchableOpacity
        className="items-start"
        onPress={() => {
          setSubCategory(item.name);
        }}>
        <View className="flex-row items-center">
          {/* Checkbox */}
          <CheckBox
            checked={item.name === subCategory ? true : false}
            containerStyle={styles.checkboxContainer}
            checkedColor={Colors.SecondaryBlue}
            onPress={() => setSubCategory(item.name)}
          />
          {/* Sub category name */}
          <Text
            className={classNames(
              'basis-4/6 text-lg font-normal text-primaryGrey',
              {
                'text-primaryBlack': item.name === subCategory,
              },
            )}>
            {item.name}
          </Text>
        </View>
      </TouchableOpacity>
    );
  };

  // set screen loading animation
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
          <Header title={t('Filter Service')} />

          {/* All categories select checkbox */}
          <TouchableOpacity
            className="items-start"
            style={{marginHorizontal: RPW(6)}}
            onPress={() => {
              selected ? setSelected(false) : setSelected(true);
            }}>
            <View className="flex-row items-center">
              <Text className={'mr-4 text-lg font-normal text-primaryBlack'}>
                {t('All categories')}
              </Text>
              <CheckBox
                checked={selected}
                containerStyle={styles.checkboxContainer}
                checkedColor={Colors.SecondaryBlue}
                onPress={() =>
                  selected ? setSelected(false) : setSelected(true)
                }
              />
            </View>
          </TouchableOpacity>

          {/* Category filter section */}
          {!selected ? (
            <View className="flex-row" style={{marginHorizontal: RPW(6)}}>
              {/* Left side main service category list */}
              <View className="basis-2/6 py-1 bg-white justify-items-center">
                <FlatList
                  className="mt-4"
                  showsVerticalScrollIndicator={false}
                  horizontal={false}
                  data={categoryData}
                  keyExtractor={(item: any) => item._id}
                  renderItem={_renderMainCategories}
                />
              </View>

              {/* Right side sub category list */}
              <View className="basis-4/6 ml-5">
                {/* Category Heading */}
                <View className="mt-5">
                  <Text className="text-lg font-semibold text-primaryBlack">
                    {mainCategory} Category
                  </Text>
                </View>
                {/* Sub service category list */}
                <FlatList
                  className="mt-4"
                  showsVerticalScrollIndicator={false}
                  horizontal={false}
                  data={subCategoryData} // use data set from DB
                  keyExtractor={(item: any) => item.sub_category_id}
                  renderItem={_renderSubCategories}
                />
              </View>
            </View>
          ) : (
            <View />
          )}

          {/* Button Container*/}
          <View
            className="flex-row absolute bg-primaryWhite w-full"
            style={styles.ButtonContainer}>
            {/* Reset button */}
            <View className="flex-0.5">
              <Button
                loading={loading}
                title={t('Reset All')}
                buttonStyle={{
                  backgroundColor: Colors.SecondaryBlue,
                }}
                onPress={() => {
                  setSubCategory('All');
                  setMainCategory('Technicians');
                  setSelected(false);
                }}
              />
            </View>
            {/* Apply button */}
            <View className="flex-0.5 ml-4">
              <Button
                loading={loading}
                title={t('Apply')}
                buttonStyle={{
                  backgroundColor: Colors.SecondaryBlue,
                }}
                onPress={() => {
                  setLoading(true);
                  navigation.navigate('Explore', {
                    mainCategory: selected ? 'All' : mainCategory,
                    subCategory: subCategory,
                  });
                  setLoading(false);
                }}
              />
            </View>
          </View>
        </View>
      </SafeAreaView>
    );
  }
};

const styles = StyleSheet.create({
  ButtonContainer: {
    paddingHorizontal: RPW(6),
    height: RPH(10),
    marginTop: RPH(90),
  },
  checkboxContainer: {
    marginLeft: -10,
    marginVertical: 0,
  },
});
