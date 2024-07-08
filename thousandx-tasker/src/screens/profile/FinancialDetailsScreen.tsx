import {View, Dimensions, ScrollView, Pressable} from 'react-native';
import React, {useState} from 'react';
import {Screen, useNav} from '../../navigation/RootNavigation';
import {Text} from '../../components/rneui';
import Icon from 'react-native-vector-icons/FontAwesome6';
import {Colors} from '../../utils/Colors';
import {SafeAreaView} from 'react-native-safe-area-context';
import { t } from 'i18next';

export const FinancialDetailsScreen: Screen<'FinancialDetails'> = ({route}) => {
  const screenWidth = Dimensions.get('window').width;

  const RPW = (percentage: number) => {
    return (percentage / 100) * screenWidth;
  };
  const navigation = useNav(); // Navigation instance
  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScrollView
        keyboardShouldPersistTaps={'handled'}
        showsVerticalScrollIndicator={false}
        style={{marginHorizontal: RPW(10)}}
        className="flex-1 bg-white">
        <View className="flex-1 bg-white mt-10">
          <View className="flex flex-col mb-7">
            <Text className="text-base font-bold text-SecondaryGrey">
              {t('Hourly Rate / Flat Fee')}
            </Text>
            <Text className="text-SecondaryGrey">Rs 500</Text>
          </View>
          <View className="flex flex-col mb-7">
            <Text className="text-base font-bold text-SecondaryGrey">
              {t('Minimum Charge')}
            </Text>
            <Text className="text-SecondaryGrey">Rs 500</Text>
          </View>
          <View className="flex flex-col mb-7">
            <Text className="text-base font-bold text-SecondaryGrey">
              {t('Payment Method')}
            </Text>
            <Text className="text-SecondaryGrey">Cash on delivery</Text>
          </View>
        </View>

        <View className="flex flex-row justify-end">
          <Pressable
            onPress={() => {
              navigation.navigate('EditFinancialDetails');
            }}
            style={{marginVertical: RPW(60), marginHorizontal: RPW(0)}}>
            <View className="rounded-full bg-secondaryBlue p-3">
              <Icon name="edit" size={30} color={Colors.PrimaryWhite} />
            </View>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
