import {NavigationContainer} from '@react-navigation/native';
import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {RootStackParamList} from './RootNavigation';
import {LoginScreen} from '../screens/login/LoginScreen.tsx';
import {SampleScreen} from '../screens/Sample/SampleScreen.tsx';
import {Colors} from '../utils/Colors.ts';
import {TabNavigator} from './TabNavigator.tsx';
import {NotificationScreen} from '../screens/notification/NotificationScreen.tsx';
import {ExploreScreen} from '../screens/explore/ExploreScreen.tsx';

const Stack = createNativeStackNavigator<RootStackParamList>();
export const RootNavigator: React.FC = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Tab"
        screenOptions={{
          headerShown: false,
          headerStyle: {
            backgroundColor: Colors.PrimaryBlue,
          },
          headerShadowVisible: false,
          headerTintColor: Colors.PrimaryWhite,
          headerTitleStyle: {
            fontWeight: 'bold',
          },
          //statusBarColor: Colors.PrimaryBlue,
        }}>
        <Stack.Screen
          name="Tab"
          component={TabNavigator}
          options={{animation: 'slide_from_bottom'}}
        />
        <Stack.Screen
          name="Notification"
          component={NotificationScreen}
          options={{animation: 'fade_from_bottom'}}
        />
        <Stack.Screen
          name="Explore"
          component={ExploreScreen}
          options={{animation: 'fade_from_bottom'}}
        />
        <Stack.Screen
          name="Login"
          component={LoginScreen}
          options={{
            title: 'Login',
          }}
        />
        <Stack.Screen
          name="Sample"
          component={SampleScreen}
          options={{title: 'Sample'}}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};
