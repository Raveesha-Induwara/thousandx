import React from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {View} from 'react-native';
import HomeScreen from '../screens/BottomNavigation/HomeScreen';
import ChatScreen from '../screens/BottomNavigation/ChatScreen';
import BookingScreen from '../screens/BottomNavigation/BookingScreen';
import Profile from '../screens/MyProfile/Profile';
import AntDesign from 'react-native-vector-icons/AntDesign';
import {Colors} from '../utils/Colors';

const Tab = createBottomTabNavigator();

const BottomNav = () => {
  return (
    //Add Bottom tab navigator with screens
    //Need to add created screens for home,chat and booking

    <Tab.Navigator
      screenOptions={{
        tabBarShowLabel: false,
        headerShown: false,
        tabBarStyle: {
          position: 'absolute',
          bottom: 25,
          left: 20,
          right: 20,
          elevation: 0,
          backgroundColor: Colors.PrimaryWhite,
          borderRadius: 40,
          height: 80,
        },
      }}>
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          headerShown: false,
          // eslint-disable-next-line react/no-unstable-nested-components
          tabBarIcon: ({focused}) => (
            <View>
              <AntDesign
                name="home"
                size={25}
                // Inline Css added Unable to add Tailwind Css
                // eslint-disable-next-line react-native/no-inline-styles
                style={{
                  width: 25,
                  height: 25,
                  color: focused ? Colors.PrimaryYellow : Colors.PrimaryBlack,
                  alignContent: 'center',
                }}
              />
            </View>
          ),
        }}
      />
      <Tab.Screen
        name="Chat"
        component={ChatScreen}
        options={{
          headerShown: false,
          // eslint-disable-next-line react/no-unstable-nested-components
          tabBarIcon: ({focused}) => (
            <View>
              <AntDesign
                name="message1"
                size={25}
                // Inline Css added Unable to add Tailwind Css
                // eslint-disable-next-line react-native/no-inline-styles
                style={{
                  width: 25,
                  height: 25,
                  color: focused ? Colors.PrimaryYellow : Colors.PrimaryBlack,
                  alignContent: 'center',
                }}
              />
            </View>
          ),
        }}
      />
      <Tab.Screen
        name="Booking"
        component={BookingScreen}
        options={{
          headerShown: false,
          // eslint-disable-next-line react/no-unstable-nested-components
          tabBarIcon: ({focused}) => (
            <View>
              <AntDesign
                name="book"
                size={25}
                // Inline Css added Unable to add Tailwind Css
                // eslint-disable-next-line react-native/no-inline-styles
                style={{
                  width: 25,
                  height: 25,
                  color: focused ? Colors.PrimaryYellow : Colors.PrimaryBlack,
                  alignContent: 'center',
                }}
              />
            </View>
          ),
        }}
      />
      <Tab.Screen
        name=" Profile"
        component={Profile}
        options={{
          headerShown: false,
          // eslint-disable-next-line react/no-unstable-nested-components
          tabBarIcon: ({focused}) => (
            <View>
              <AntDesign
                name="solution1"
                size={25}
                // Inline Css added Unable to add Tailwind Css
                // eslint-disable-next-line react-native/no-inline-styles
                style={{
                  width: 25,
                  height: 25,
                  color: focused ? Colors.PrimaryYellow : Colors.PrimaryBlack,
                  alignContent: 'center',
                }}
              />
            </View>
          ),
        }}
      />
    </Tab.Navigator>
  );
};

export default BottomNav; //export the component
