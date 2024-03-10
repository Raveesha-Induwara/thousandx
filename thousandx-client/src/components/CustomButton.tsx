import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import React from 'react';
import {Colors} from '../utils/Colors';

interface ButtonProps {
  text: string;
  action: any;
  flag: boolean;
}

export const CustomButton: React.FC<ButtonProps> = ({text, action, flag}) => {
  // determine button text color
  const textColor = flag ? Colors.PrimaryWhite : Colors.PrimaryBlue;

  return (
    <TouchableOpacity onPress={action}>
      <View
        className="items-center my-2 rounded-xl"
        // Select style according to the button is primary or secondary
        style={flag ? styles.primaryBtn : styles.btnStyle}>
        <Text className="py-3 text-base font-bold" style={{color: textColor}}>
          {text}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  btnStyle: {
    backgroundColor: Colors.PrimaryWhite,
    borderWidth: 1,
    borderBlockColor: Colors.PrimaryBlue,
  },
  primaryBtn: {
    backgroundColor: Colors.PrimaryBlue,
    color: Colors.PrimaryWhite,
    borderWidth: 1,
    borderBlockColor: Colors.PrimaryBlue,
  },
});
