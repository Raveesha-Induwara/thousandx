import {Screen, useNav} from '../../navigation/RootNavigation';
import {Dimensions, View, StatusBar, BackHandler} from 'react-native';
import {Button, Text} from '../../components/rneui';
import React from 'react';
import {useTranslation} from 'react-i18next';
import Icon from 'react-native-vector-icons/FontAwesome6';
import {Colors} from '../../utils/Colors';
import {useFocusEffect} from '@react-navigation/native';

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
    <View className="flex-1 bg-white">
      <StatusBar
        backgroundColor={Colors.PrimaryWhite}
        barStyle={'dark-content'}
      />
      <View
        className="flex-grow"
        style={{marginHorizontal: RPW(6), marginVertical: RPH(20)}}>
        {/* Order details */}
        <View>
          <View className="pb-8 flex-row justify-center">
            <Icon name="circle-check" size={175} color={Colors.SecondaryBlue} />
          </View>

          <View className="flex-row justify-center">
            <Text className="text-lg font-medium">{t('Booked and Done!')}</Text>
          </View>
          <View className="mb-5 flex-row justify-center">
            <Text className="my-3 text-primaryBlue">
              {t('Order Id : ')} {route.params.orderID}
            </Text>
          </View>
        </View>

        {/* Apply button */}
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
