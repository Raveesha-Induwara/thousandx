import {View, Text, SafeAreaView, ScrollView} from 'react-native';
import React from 'react';
import {Screen, useNav} from '../../navigation/RootNavigation';

export const BookingDetailsScreen: Screen<'BookingDetails'> = ({route}) => {
  const navigation = useNav();
  return (
    <SafeAreaView>
      <ScrollView>
        <View>
          <Text className="mt-10 text-2xl font-bold text-center text-colors-PrimaryBlack">
            {route.params.name}
          </Text>
          <View className=""></View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
