import {BackHandler, View} from 'react-native';
import {Text} from '../../components/rneui';
import React from 'react';
import {useFocusEffect} from '@react-navigation/native';

export const CalenderScreen = () => {
  // Back handler function
  // Stop Going back from Home to Login
  const handlerBackPress = () => {
    BackHandler.exitApp();
    return true;
  };

  useFocusEffect(() => {
    BackHandler.addEventListener('hardwareBackPress', handlerBackPress);
    return () => {
      BackHandler.removeEventListener('hardwareBackPress', handlerBackPress);
    };
  });

  return (
    <View>
      <Text>CalenderScreen</Text>
    </View>
  );
};
