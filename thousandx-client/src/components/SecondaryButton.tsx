import {View, Text, TouchableOpacity, Dimensions} from 'react-native';
import React from 'react';

interface ButtonProps {
  text: string;
  action: any;
  bgColor: string;
}

// Get screen dimension
const screenWidth = Dimensions.get('window').width;

// RPW is a function to set responsive width
const RPW = (percentage: number) => {
  return (percentage / 100) * screenWidth;
};

export const SecondaryButton: React.FC<ButtonProps> = ({
  text,
  action,
  bgColor,
}) => {
  return (
    <View>
      <TouchableOpacity onPress={action}>
        <View
          className="my-10 rounded-xl items-center"
          style={{width: RPW(30), backgroundColor: bgColor}}>
          <Text className="py-3 text-xl font-bold text-primaryWhite">
            {text}
          </Text>
        </View>
      </TouchableOpacity>
    </View>
  );
};
