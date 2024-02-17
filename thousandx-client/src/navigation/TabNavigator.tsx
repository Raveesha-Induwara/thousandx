import React from 'react';
import {Dimensions, StyleSheet} from 'react-native';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import FontAwesome6 from 'react-native-vector-icons/FontAwesome6';
import Entypo from 'react-native-vector-icons/Entypo';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import {Colors} from '../utils/Colors';
import {HomeScreen} from '../screens/home-dashboard/HomeScreen';
import {BookingScreen} from '../screens/booking/BookingScreen';
import {ChatScreen} from '../screens/chat/ChatScreen';
import {ProfileScreen} from '../screens/user-profile/ProfileScreen';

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
      screenOptions={{
        tabBarShowLabel: false,
        tabBarHideOnKeyboard: true,
        tabBarActiveTintColor: Colors.PrimaryYellow,
        headerShown: false,
        tabBarStyle: styles.tabBarStyle,
      }}>
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          tabBarIcon: ({focused}) => (
            <FontAwesome6
              name="house"
              size={25}
              color={focused ? Colors.PrimaryYellow : Colors.PrimaryBlue}
            />
          ),
        }}
      />
      <Tab.Screen
        name="Booking"
        component={BookingScreen}
        options={{
          tabBarIcon: ({focused}) => (
            <MaterialIcons
              name="library-books"
              size={30}
              color={focused ? Colors.PrimaryYellow : Colors.PrimaryBlue}
            />
          ),
        }}
      />
      <Tab.Screen
        name="Chat"
        component={ChatScreen}
        options={{
          //tabBarStyle: {display: 'none'},
          tabBarIcon: ({focused}) => (
            <Entypo
              name="chat"
              size={25}
              color={focused ? Colors.PrimaryYellow : Colors.PrimaryBlue}
            />
          ),
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          tabBarIcon: ({focused}) => (
            <FontAwesome6
              name="user-large"
              size={25}
              color={focused ? Colors.PrimaryYellow : Colors.PrimaryBlue}
            />
          ),
        }}
      />
    </Tab.Navigator>
  );
};

const styles = StyleSheet.create({
  tabBarStyle: {
    height: RPH(8),
    position: 'absolute',
    backgroundColor: Colors.PrimaryLightGrey,
    borderTopWidth: 0,
    elevation: 0,
    borderTopColor: 'transparent',
  },
});
