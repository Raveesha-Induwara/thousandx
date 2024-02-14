import {View, Text, StyleSheet} from 'react-native';
import React from 'react';
import {Colors} from '../utils/Colors';

interface NotificationProps {
  message: string;
  title: string;
  time: string;
}

export const Notification: React.FC<NotificationProps> = ({
  message,
  title,
  time,
}) => {
  return (
    <View
      className="mx-7 mb-5 p-5 bg-primaryLightGrey  rounded-xl drop-shadow-lg"
      style={(styles.boxShadow, styles.androidShadow)}>
      <View className="flex-row justify-between">
        <Text className="text-primaryBlack text-lg font-bold">{title}</Text>
        <Text className="text-primaryBlack text-sm font-medium">{time}</Text>
      </View>
      <View className="mt-2">
        <Text className="text-primaryBlack font-normal text-lg">{message}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  boxShadow: {
    shadowColor: Colors.PrimaryBlack,
    shadowOffset: {
      width: 6,
      height: 6,
    },
    shadowOpacity: 1,
    shadowRadius: 4,
  },
  androidShadow: {
    elevation: 5,
  },
});

// border- border-primaryYellow
