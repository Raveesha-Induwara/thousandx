import {View} from 'react-native';
import {Text} from '../rneui';
import React from 'react';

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
    <View className="mb-2 px-5 py-3 bg-primaryLightGrey">
      <View className="flex-row justify-between">
        <Text className="text-primaryBlack text-base font-normal">{title}</Text>
        <Text className="text-primaryBlack text-sm font-medium">{time}</Text>
      </View>
      <View className="mt-2">
        <Text className="text-primaryGrey font-normal text-sm">{message}</Text>
      </View>
    </View>
  );
};

// const styles = StyleSheet.create({
//   boxShadow: {
//     shadowColor: Colors.PrimaryBlack,
//     shadowOffset: {
//       width: 6,
//       height: 6,
//     },
//     shadowOpacity: 1,
//     shadowRadius: 4,
//   },
//   androidShadow: {
//     elevation: 5,
//   },
// });
