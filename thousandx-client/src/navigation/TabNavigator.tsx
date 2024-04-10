import React from 'react';
import {Dimensions, StyleSheet} from 'react-native';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Ionicons from 'react-native-vector-icons/Ionicons';
import AntDesign from 'react-native-vector-icons/AntDesign';
import {Colors} from '../utils/Colors';
import {HomeScreen} from '../screens/home-dashboard/HomeScreen';
import { BookingScreen } from '../screens/Booking/BookingScreen';
import ChatScreen from '../screens/chat/ChatScreen';
import ProfileScreen from '../screens/my-profile/ProfileScreen';

// Get screen dimension
const screenHeight = Dimensions.get('window').height;

// RPH is a function to set responsive height
const RPH = (percentage: number) => {
  return (percentage / 100) * screenHeight;
};

const Tab = createBottomTabNavigator();

export const TabNavigator = () => {
  return (
    <Tab.Navigator
      initialRouteName="Home"
      screenOptions={({route}) => ({
        tabBarShowLabel: true,
        tabBarLabelStyle: styles.tabBarLabelStyle,
        tabBarHideOnKeyboard: true,
        tabBarActiveTintColor: Colors.PrimaryBlack,
        headerShown: false,
        tabBarStyle: styles.tabBarStyle,

        // eslint-disable-next-line react/no-unstable-nested-components
        tabBarIcon: ({focused, color}) => {
          let iconName;

          if (route.name === 'Home') {
            iconName = focused ? 'home-outline' : 'home-outline';
          } else if (route.name === 'Booking') {
            iconName = focused ? 'bars' : 'bars';
            return <AntDesign name={iconName} size={33} color={color} />;
          } else if (route.name === 'Chat') {
            iconName = focused ? 'chatbubbles-outline' : 'chatbubbles-outline';
          } else if (route.name === 'Profile') {
            iconName = focused
              ? 'account-circle-outline'
              : 'account-circle-outline';
            return (
              <MaterialCommunityIcons name={iconName} size={32} color={color} />
            );
          }
          // You can return any component that you like here!
          return (
            <Ionicons
              name={iconName ?? 'defaultIcon'}
              size={30}
              color={color}
            />
          );
        },
      })}>
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          tabBarLabel: 'Home',
        }}
      />
      <Tab.Screen
        name="Booking"
        component={BookingScreen}
        options={{
          tabBarLabel: 'Activities',
        }}
      />
      <Tab.Screen
        name="Chat"
        component={ChatScreen}
        options={{
          tabBarLabel: 'Chat',
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          tabBarLabel: 'Profile',
        }}
      />
    </Tab.Navigator>
  );
};

const styles = StyleSheet.create({
  tabBarStyle: {
    height: RPH(9),
    position: 'absolute',
    backgroundColor: Colors.PrimaryWhite,
    elevation: 2,
  },
  tabBarLabelStyle: {
    marginTop: -8,
    marginBottom: 6,
    fontWeight: 'normal',
    fontSize: 14,
    textAlign: 'center',
  },
});
