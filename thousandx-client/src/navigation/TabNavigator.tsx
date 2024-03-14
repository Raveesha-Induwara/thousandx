import React from 'react';
import {Dimensions, StyleSheet} from 'react-native';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import {Colors} from '../utils/Colors';
import {HomeScreen} from '../screens/home-dashboard/HomeScreen';
import {BookingScreen} from '../screens/booking/BookingScreen';
import ChatScreen from '../screens/chat/ChatScreen';
import Profile from '../screens/my-profile/ProfileScreen.tsx';
import {FONT_FAMILY} from '../../App';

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
        tabBarInactiveTintColor: Colors.SecondaryGrey,
        tabBarActiveTintColor: Colors.PrimaryBlack,
        headerShown: false,
        tabBarStyle: styles.tabBarStyle,

        // eslint-disable-next-line react/no-unstable-nested-components
        tabBarIcon: ({focused, color}) => {
          let iconName;

          if (route.name === 'Home') {
            iconName = focused ? 'home-sharp' : 'home-outline';
          } else if (route.name === 'Booking') {
            iconName = focused ? 'library-books' : 'library-books';
            return <MaterialIcons name={iconName} size={30} color={color} />;
          } else if (route.name === 'Chat') {
            iconName = focused ? 'chatbubbles' : 'chatbubbles-outline';
          } else if (route.name === 'Profile') {
            iconName = focused ? 'account-circle' : 'account-circle-outline';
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
          title: 'My Booking',
          // headerShown: true,
          // headerTitleAlign: 'center',
          // headerShadowVisible: false,

          // headerTitleStyle: {
          //   fontFamily: FONT_FAMILY,
          //   fontWeight: '700',
          //   color: Colors.PrimaryBlack,
          // },
          // headerStyle: {
          //   backgroundColor: Colors.PrimaryWhite,
          // },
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
        component={Profile}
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
    marginTop: 0,
    marginBottom: 6,
    fontWeight: 'bold',
    fontSize: 14,
    textAlign: 'center',
  },
});
