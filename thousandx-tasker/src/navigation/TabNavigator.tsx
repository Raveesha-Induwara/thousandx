import React from 'react';
import {Dimensions, StyleSheet} from 'react-native';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Ionicons from 'react-native-vector-icons/Ionicons';
import AntDesign from 'react-native-vector-icons/AntDesign';
import {Colors} from '../utils/Colors';
import {CalenderScreen} from '../screens/calender/CalenderScreen';
import {useTranslation} from 'react-i18next';
import {TaskScreen} from '../screens/tasks/TaskScreen';
import {ProfileScreen} from '../screens/profile/ProfileScreen';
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
      initialRouteName="Calender"
      screenOptions={({route}) => ({
        tabBarShowLabel: true,
        tabBarLabelStyle: styles.tabBarLabelStyle,
        tabBarHideOnKeyboard: true,
        tabBarActiveTintColor: Colors.PrimaryBlack,
        headerShown: true,
        headerTitleAlign: 'center',
        tabBarStyle: styles.tabBarStyle,

        // eslint-disable-next-line react/no-unstable-nested-components
        tabBarIcon: ({focused, color}) => {
          let iconName;

          if (
            route.name === 'Calender' ||
            route.name === 'දින දර්ශනය' ||
            route.name === 'கேலண்டர்'
          ) {
            iconName = focused ? 'calendar-outline' : 'calendar-outline';
          } else if (
            route.name === 'Tasks' ||
            route.name === 'කාර්යයන්' ||
            route.name === 'பணிகள்'
          ) {
            iconName = focused ? 'bars' : 'bars';
            return <AntDesign name={iconName} size={33} color={color} />;
          } else if (
            route.name === 'Chat List' ||
            route.name === 'කතාබස් ලැයිස්තුව' ||
            route.name === 'சாட் பட்டியல்'
          ) {
            iconName = focused ? 'chatbubbles-outline' : 'chatbubbles-outline';
          } else if (
            route.name === 'Profile' ||
            route.name === 'ගිණුම' ||
            route.name === 'சுயவிவரம்'
          ) {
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
        name={t('Calender')}
        component={CalenderScreen}
        options={{
          tabBarLabel: t('Calender'),
        }}
      />
      <Tab.Screen
        name={t('Tasks')}
        component={TaskScreen}
        options={{
          tabBarLabel: t('Tasks'),
          headerTitle: t('My Tasks'),
        }}
      />
      <Tab.Screen
        name={t('Chat List')}
        component={ChatDisplayScreen}
        options={{
          tabBarLabel: t('Chat'),
        }}
      />
      <Tab.Screen
        name={t('Profile')}
        component={ProfileScreen}
        options={{
          tabBarLabel: t('Profile'),
          headerShown: false,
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
