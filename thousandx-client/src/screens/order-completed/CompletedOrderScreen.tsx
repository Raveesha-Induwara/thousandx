import {Screen, useNav} from '../../navigation/RootNavigation';
import {Dimensions, View, StatusBar, BackHandler} from 'react-native';
import {Button, Text} from '../../components/rneui';
import React from 'react';
import {useTranslation} from 'react-i18next';
import {useFocusEffect} from '@react-navigation/native';
import LottieView from 'lottie-react-native';
import {DateTimePickerAndroid} from '@react-native-community/datetimepicker';

// Get screen dimension
const screenWidth = Dimensions.get('window').width;
const screenHeight = Dimensions.get('window').height;

// RPH and RPW are functions to set responsive width and height
const RPW = (percentage: number) => {
  return (percentage / 100) * screenWidth;
};

const RPH = (percentage: number) => {
  return (percentage / 100) * screenHeight;
};

export const CompletedOrderScreen: Screen<'CompletedOrder'> = ({route}) => {
  const navigation = useNav();
  const {t} = useTranslation();

  // Back handler function
  // Stop Go to back screen
  const handlerBackPress = () => {
    BackHandler.removeEventListener;
    return true;
  };

  useFocusEffect(() => {
    BackHandler.addEventListener('hardwareBackPress', handlerBackPress);
    return () => {
      BackHandler.removeEventListener('hardwareBackPress', handlerBackPress);
    };
  });

  return (
    <View className="items-center justify-center flex-1 bg-white">
      <View
        className=""
        style={{marginHorizontal: RPW(6), marginVertical: RPH(20)}}>
        {/* Order details */}
        <View>
          <View className="flex-row justify-center pb-8">
            <LottieView
              source={require('../../assets/animations/completed.json')}
              autoPlay
              loop={false}
              style={{width: RPW(80), height: RPH(50)}}
            />
          </View>
          <View className="flex-row justify-center">
            <Text className="text-lg font-medium">{t('Booked and Done!')}</Text>
          </View>
          <View className="flex-row justify-center mb-5">
            <Text className="my-3 text-primaryBlue">
              {t('Order Id : ')} {route.params.orderID}
            </Text>
          </View>
        </View>
      </View>
      {/* Apply button */}
      <View className="absolute w-full px-5 bottom-5">
        <Button
          title={t('Done')}
          secondary
          onPress={() => {
            navigation.navigate('Tab');
          }}
        />
      </View>
    </View>
  );
};
