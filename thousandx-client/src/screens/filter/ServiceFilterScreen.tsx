import {
  View,
  TouchableOpacity,
  Dimensions,
  StatusBar,
  SafeAreaView,
  StyleSheet,
  FlatList,
  ActivityIndicator,
  ScrollView,
} from 'react-native';
import React, {useCallback, useEffect, useState} from 'react';
import {Colors} from '../../utils/Colors';
import {useNav} from '../../navigation/RootNavigation';
import {useTranslation} from 'react-i18next';
import {Text, Button, CheckBox} from '../../components/rneui';
import {useConnection} from '@sezenta/react-native-connection';
import {MasterData, useMasterData} from '../../common/MasterData.tsx';
import {useFocusEffect} from '@react-navigation/native';
import classNames from 'classnames';
import Form from '../../components/form/index.ts';
import AsyncStorage from '@react-native-async-storage/async-storage';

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
  const [form] = Form.useForm();
  const navigation = useNav();
  const {t} = useTranslation();
  const connection = useConnection();
  const {getMasterDataValue, getMasterDataType} = useMasterData();
  const [isLoading, setIsLoading] = useState(true);
  const [categoryData, setCategoryData] = useState<Array<Object>>();
  const [subCategoryData, setSubCategoryData] = useState(null);
  const [categorySelect, setCategorySelect] = useState<boolean>(false);
  const [locationSelect, setLocationSelect] = useState<boolean>(true);
  const [mainCategory, setMainCategory] = useState<any>('43'); // set default main category as Technicians
  const [subCategory, setSubCategory] = useState<any>();
  const [location, setLocation] = useState<any>();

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
      const res = connection.get(
        `service-category/${getMasterDataValue(mainCategory)}`,
      );
      res.then(response => {
        setSubCategoryData(response.data);
        setIsLoading(false);
      });
    } catch (e) {
      console.log('Error ', e);
    }
  }, [categoryData, connection, getMasterDataValue, mainCategory]);

  // Reading stored value from async storage
  const getData = async () => {
    try {
      const main = await AsyncStorage.getItem('mainCategory');
      const sub = await AsyncStorage.getItem('subCategory');
      const area = await AsyncStorage.getItem('location');
      // console.log('get location=======-----', area);
      if (main != null) {
        setMainCategory(main);
      }
      if (sub != null) {
        setSubCategory(sub);
      }
      if (area != null && area !== 'All island') {
        setLocation(area);
        setLocationSelect(false);
      }
    } catch (e) {
      // error reading value
    }
  };

  // Fetch data from async storage
  useFocusEffect(
    useCallback(() => {
      getData();
    }, []),
  );

  // Storing string value to async storage
  const storeData = async () => {
    try {
      await AsyncStorage.setItem('mainCategory', mainCategory);
      await AsyncStorage.setItem('subCategory', subCategory);
      locationSelect
        ? await AsyncStorage.setItem('location', 'All island')
        : await AsyncStorage.setItem('location', location);
    } catch (e) {
      // saving error
    }
  };

  // Remove stored data from async storage
  const removeValue = async () => {
    try {
      await AsyncStorage.removeItem('location');
      await AsyncStorage.removeItem('mainCategory');
      await AsyncStorage.removeItem('subCategory');
    } catch (e) {
      // remove error
    }
  };

  // Main category items render method
  const _renderMainCategories = ({item}: any) => {
    return (
      <View className="mb-5">
        <TouchableOpacity
          onPress={() => {
            setMainCategory(item._id); // set main category id
          }}>
          <View
            className={classNames(
              'py-2 px-2 items-center justify-items-center bg-primaryLightGrey rounded-md',
              {'bg-secondaryBlue': item._id === mainCategory},
            )}>
            {/* Main category name */}
            <Text
              className={classNames('text-base font-medium text-primaryGrey', {
                'text-primaryWhite': item._id === mainCategory,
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
          setSubCategory(item.name); // set sub category id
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
              'basis-4/6 text-base font-normal text-primaryGrey',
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
        <ScrollView
          className="flex-grow bg-primaryWhite"
          style={{paddingHorizontal: RPW(6), paddingBottom: RPH(10)}}>
          {/* All island location filter checkbox */}
          <View className="mt-5 flex-row items-center justify-between">
            <Text className="mr-4 text-lg font-normal text-primaryBlack">
              {t('Location')}
            </Text>
            <TouchableOpacity
              className="items-start"
              onPress={() => {
                locationSelect
                  ? setLocationSelect(false)
                  : setLocationSelect(true);
              }}>
              <View className="flex-row items-center">
                <Text className="mr-4 text-lg font-normal text-primaryBlack">
                  {t('All island')}
                </Text>
                <CheckBox
                  checked={locationSelect}
                  containerStyle={styles.checkboxContainer}
                  checkedColor={Colors.SecondaryBlue}
                  onPress={() =>
                    locationSelect
                      ? setLocationSelect(false)
                      : setLocationSelect(true)
                  }
                />
              </View>
            </TouchableOpacity>
          </View>

          {/* Location filter section */}
          {!locationSelect ? (
            <View>
              {/* Form */}
              <Form
                form={form}
                initialValues={{city: location}}
                onValuesChange={(values: any) => {
                  setLocation(values.city);
                }}>
                <Form.Items
                  schema={[
                    {
                      id: 'city',
                      type: 'enum',
                      props: {type: 'City', value: location},
                    },
                  ]}
                />
              </Form>
            </View>
          ) : (
            <View />
          )}

          {/* All categories select checkbox */}
          <TouchableOpacity
            className="mt-2 items-start"
            onPress={() => {
              categorySelect
                ? setCategorySelect(false)
                : setCategorySelect(true);
            }}>
            <View className="flex-row items-center">
              <Text className={'mr-4 text-lg font-normal text-primaryBlack'}>
                {t('All categories')}
              </Text>
              <CheckBox
                checked={categorySelect}
                containerStyle={styles.checkboxContainer}
                checkedColor={Colors.SecondaryBlue}
                onPress={() =>
                  categorySelect
                    ? setCategorySelect(false)
                    : setCategorySelect(true)
                }
              />
            </View>
          </TouchableOpacity>

          {/* Category filter section */}
          {!categorySelect ? (
            <View className="flex-row">
              {/* Left side main service category list */}
              <View className="basis-2/6 py-1 bg-white justify-items-center">
                <FlatList
                  className="mt-4"
                  showsVerticalScrollIndicator={false}
                  horizontal={false}
                  scrollEnabled={false}
                  data={categoryData}
                  keyExtractor={(item: any) => item._id}
                  renderItem={_renderMainCategories}
                />
              </View>

              {/* Right side sub category list */}
              <View className="basis-4/6 ml-5">
                {/* Category Heading */}
                <View className="mt-5 flex-row">
                  <MasterData
                    className="text-base font-semibold text-primaryBlack"
                    children={mainCategory}
                  />
                  <Text className="text-base font-semibold text-primaryBlack">
                    {' '}
                    Category
                  </Text>
                </View>
                {/* Sub service category list */}
                <FlatList
                  className="mt-4"
                  showsVerticalScrollIndicator={true}
                  horizontal={false}
                  scrollEnabled={false}
                  data={subCategoryData} // use data set from DB
                  keyExtractor={(item: any) => item.sub_category_id}
                  renderItem={_renderSubCategories}
                />
              </View>
            </View>
          ) : (
            <View />
          )}
        </ScrollView>

        {/* Button Container*/}
        <View
          className="flex-row absolute bg-primaryWhite w-full"
          style={styles.ButtonContainer}>
          {/* Reset button */}
          <View className="flex-0.5">
            <Button
              title={t('Reset All')}
              secondary
              onPress={() => {
                removeValue();
                setSubCategory('All');
                setMainCategory('43');
                setCategorySelect(false);
                setLocationSelect(true);
              }}
            />
          </View>
          {/* Apply button */}
          <View className="flex-0.5 ml-4">
            <Button
              title={t('Apply')}
              secondary
              onPress={() => {
                form.submit();
                storeData();
                navigation.navigate('Explore', {searchText: ''});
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
    height: RPH(10),
    marginTop: RPH(84),
  },
  checkboxContainer: {
    marginLeft: -10,
    marginVertical: 0,
  },
});
