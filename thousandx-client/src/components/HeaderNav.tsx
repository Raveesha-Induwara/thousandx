import React from 'react';
import {View, Text, TouchableOpacity, Dimensions} from 'react-native';
import FontAwesome6 from 'react-native-vector-icons/FontAwesome6';
import {Colors} from '../utils/Colors';
import {useNav} from '../navigation/RootNavigation';

// Get screen dimension
const screenWidth = Dimensions.get('window').width;

// RPW is a function to set responsive width
const RPW = (percentage: number) => {
  return (percentage / 100) * screenWidth;
};

interface HeaderProps {
  title: string;
}

export const Header: React.FC<HeaderProps> = ({title}) => {
  const navigation = useNav();

  return (
    <View className="mb-8 py-10 rounded-b-3xl shadow-sm">
      <View
        className="flex-row justify-between"
        style={{marginHorizontal: RPW(6)}}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <FontAwesome6
            name="angle-left"
            size={35}
            color={Colors.PrimaryBlack}
          />
        </TouchableOpacity>
        <View className="">
          <Text className="text-2xl font-extrabold text-primaryBlack">
            {title}
          </Text>
        </View>
        <View />
      </View>
    </View>
  );
};
