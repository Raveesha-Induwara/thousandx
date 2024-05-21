import React from 'react';
import {Dimensions, StyleSheet} from 'react-native';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Ionicons from 'react-native-vector-icons/Ionicons';
import AntDesign from 'react-native-vector-icons/AntDesign';
import {Colors} from '../utils/Colors';
import {HomeScreen} from '../screens/home-dashboard/HomeScreen';
import {BookingsScreen} from '../screens/bookings/BookingsScreen';
import ProfileScreen from '../screens/my-profile/ProfileScreen';
import {useTranslation} from 'react-i18next';
import ChatDisplayScreen from '../screens/chat/ChatDisplayScreen';

// Get screen dimension
const screenHeight = Dimensions.get('window').height;

// RPH is a function to set responsive height
const RPH = (percentage: number) => {
  return (percentage / 100) * screenHeight;
};

const Tab = createBottomTabNavigator();

export const TabNavigator = () => {
  const {t} = useTranslation();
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
          } else if (route.name === 'Bookings' || route.name === 'සේවාවන්') {
            iconName = focused ? 'bars' : 'bars';
            return <AntDesign name={iconName} size={33} color={color} />;
          } else if (
            route.name === 'Chat List' ||
            route.name === 'කතාබස් ලැයිස්තුව'
          ) {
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
          tabBarLabel: t('Home'),
        }}
      />
      <Tab.Screen
        name={t('Bookings')}
        component={BookingsScreen}
        options={{
          headerShown: true,
          headerShadowVisible: true,
          tabBarLabel: t('Bookings'),
          headerTitleAlign: 'center',
          headerTitleStyle: {fontSize: 22, fontWeight: '500'},
        }}
      />
      <Tab.Screen
        name={t('Chat List')}
        component={ChatDisplayScreen}
        options={{
          headerShown: true,
          headerShadowVisible: true,
          tabBarLabel: t('Chat'),
          headerTitleAlign: 'center',
          headerTitleStyle: {fontSize: 22, fontWeight: 'bold'},
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          tabBarLabel: t('Profile'),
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
