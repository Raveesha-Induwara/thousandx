import {Dimensions, StatusBar, Text, View} from 'react-native';
import React from 'react';
import {SafeAreaView} from 'react-native-safe-area-context';
import {Colors} from '../../utils/Colors';
import {Header} from '../../components/HeaderNav';
import {Notification} from '../../components/Notification';
import NotificationData from '../../data/notificationData';
import {ScrollView} from '../../components/rneui';

// Get screen dimension
const screenWidth = Dimensions.get('window').width;

// RPW is a function to set responsive width
const RPW = (percentage: number) => {
  return (percentage / 100) * screenWidth;
};

export const NotificationScreen = () => {
  const getDate = (date: string) => {
    const months = [
      'Jan',
      'Feb',
      'Mar',
      'Apr',
      'May',
      'June',
      'July',
      'Aug',
      'Sep',
      'Oct',
      'Nov',
      'Dec',
    ];

    const d = new Date(); // Feb 14 2024
    const today = `${months[d.getMonth()]} ${d.getDate()} ${d.getFullYear()}`;
    const yesterday = `${months[d.getMonth()]} ${
      d.getDate() - 1
    } ${d.getFullYear()}`;

    if (today === date) {
      return 'Today';
    } else if (yesterday === date) {
      return 'Yesterday';
    }
    return date;
  };

  return (
    <SafeAreaView className="flex-1">
      <StatusBar
        backgroundColor={Colors.PrimaryWhite}
        barStyle={'dark-content'}
      />
      <ScrollView className="flex-grow bg-primaryWhite">
        {/* Call the Header component */}
        <Header title="Notifications" />

        {/* Display notification list */}
        <View style={{marginHorizontal: RPW(6)}}>
          <ScrollView showsVerticalScrollIndicator={false}>
            {NotificationData.map(item => (
              <View className="mb-5">
                <View className="mb-5 place-self-center">
                  <Text className="text-primaryGrey text-sm font-bold ">
                    {getDate(item.date)}
                  </Text>
                </View>
                <Notification
                  title={item.title}
                  message={item.message}
                  time={item.time}
                />
              </View>
            ))}
          </ScrollView>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
