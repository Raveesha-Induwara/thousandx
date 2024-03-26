import React from 'react';
import {View, Text, TouchableOpacity, Dimensions} from 'react-native';
import FontAwesome6 from 'react-native-vector-icons/FontAwesome6';
import {Colors} from '../utils/Colors';
import {useNav} from '../navigation/RootNavigation';
import {SafeAreaView} from 'react-native-safe-area-context';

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
    <SafeAreaView className="mb-8 shadow-sm rounded-b-3xl bg-primaryWhite">
      <View
        className="py-6 -mt-6 flex-row justify-between items-center"
        style={{marginHorizontal: RPW(6)}}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <FontAwesome6
            name="angle-left"
            size={30}
            color={Colors.PrimaryBlack}
          />
        </TouchableOpacity>
        <View className="">
          <Text className="text-2xl font-semibold text-secondaryBlack">
            {title}
          </Text>
        </View>
        <View />
      </View>
    </SafeAreaView>
  );
};
