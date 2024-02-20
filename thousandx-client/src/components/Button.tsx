import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import React from 'react';
import {Colors} from '../utils/Colors';

interface ButtonProps {
  text: string;
  action: any;
  primaryButton: boolean;
}

export const PrimaryButton: React.FC<ButtonProps> = ({
  text,
  action,
  primaryButton,
}) => {
  // determine button text color
  const textColor = primaryButton ? Colors.PrimaryWhite : Colors.PrimaryBlue;

  return (
    <TouchableOpacity onPress={action}>
      <View
        className="my-10 rounded-xl items-center"
        // Select style according to the button is primary or secondary
        style={primaryButton ? styles.primaryBtn : styles.btnStyle}>
        <Text className="py-3 text-xl font-bold" style={{color: textColor}}>
          {text}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  btnStyle: {
    backgroundColor: Colors.PrimaryWhite,
    borderWidth: 2,
    borderBlockColor: Colors.PrimaryBlue,
  },
  primaryBtn: {
    backgroundColor: Colors.PrimaryBlue,
    color: Colors.PrimaryWhite,
  },
});
