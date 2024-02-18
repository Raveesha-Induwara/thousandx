import React from 'react';
import {StyleSheet} from 'react-native';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import FontAwesome6 from 'react-native-vector-icons/FontAwesome6';
import Entypo from 'react-native-vector-icons/Entypo';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import {Colors} from '../utils/Colors';
import {HomeScreen} from '../screens/home-dashboard/HomeScreen';
import {BookingsScreen} from '../screens/myBookings/BookingsScreen';
import ChatScreen from '../screens/chat/ChatScreen';
import {ProfileScreen} from '../screens/user-profile/ProfileScreen';
import {FONT_FAMILY} from '../../App';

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
              color={focused ? Colors.PrimaryBlue : Colors.PrimaryBlack}
            />
          ),
        }}
      />
      <Tab.Screen
        name="Booking"
        component={BookingsScreen}
        options={{
          title: 'My Booking',
          headerShown: true,
          headerTitleAlign: 'center',
          headerShadowVisible: false,

          headerTitleStyle: {
            fontFamily: FONT_FAMILY,
            fontWeight: '700',
            color: Colors.PrimaryBlack,
          },
          headerStyle: {
            backgroundColor: Colors.PrimaryWhite,
          },

          tabBarIcon: ({focused}) => (
            <MaterialIcons
              name="library-books"
              size={30}
              color={focused ? Colors.PrimaryBlue : Colors.PrimaryBlack}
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
              color={focused ? Colors.PrimaryBlue : Colors.PrimaryBlack}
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
              color={focused ? Colors.PrimaryBlue : Colors.PrimaryBlack}
            />
          ),
        }}
      />
    </Tab.Navigator>
  );
};

const styles = StyleSheet.create({
  tabBarStyle: {
    height: 60,
    position: 'absolute',
    backgroundColor: Colors.PrimaryWhite,
    borderTopWidth: 0,
    elevation: 0,
    borderTopColor: 'transparent',
  },
});
