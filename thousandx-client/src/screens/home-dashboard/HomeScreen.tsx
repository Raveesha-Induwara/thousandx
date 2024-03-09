import {StatusBar, StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {Colors} from '../../utils/Colors';
import HeaderNavGation from '../../components/header/HeaderNavGation';

const HomeScreen = () => {
  <StatusBar backgroundColor={Colors.PrimaryWhite} />;
  return (
    <View>
      <HeaderNavGation />
      <Text></Text>
    </View>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({});
