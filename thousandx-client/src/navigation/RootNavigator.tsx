import {NavigationContainer} from '@react-navigation/native';
import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {RootStackParamList} from './RootNavigation';
import {LoginScreen} from '../screens/login/LoginScreen.tsx';
import {SampleScreen} from '../screens/Sample/SampleScreen.tsx';
import {Colors} from '../utils/Colors.ts';
import { TaskerProfileScreen } from '../screens/TaskerProfile/TaskerProfileScreen.tsx';

const Stack = createNativeStackNavigator<RootStackParamList>();
export const RootNavigator: React.FC = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="TaskerProfile"
        screenOptions={{
          headerStyle: {
            //backgroundColor: Colors.Primary,
          },
          headerShown:false,
          headerShadowVisible: false,
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
          //statusBarColor: Colors.Primary,
        }}>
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
        <Stack.Screen
          name="TaskerProfile"
          component={TaskerProfileScreen}
          options={{
            title: 'TaskerProfile',
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};
