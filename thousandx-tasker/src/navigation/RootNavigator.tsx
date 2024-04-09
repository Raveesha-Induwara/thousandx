import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {RootStackParamList} from './RootNavigation';
import { Colors } from '../utils/Colors';
//screens
import { WelcomeScreen } from '../screens/welcome/WelcomeScreen';
import { SignUpScreen } from '../screens/signup/SignUpScreen';
import {SignInScreen} from '../screens/signin/SignInScreen';
import { OnboardingScreen } from '../screens/splash/OnBoardingScreen';
import { SignInVerificationScreen } from '../screens/signin/SignInVerificationScreen';


const Stack = createNativeStackNavigator<RootStackParamList>();

export const RootNavigator: React.FC = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="OnBoarding"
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
          name="OnBoarding"
          component={OnboardingScreen}
          options={{
            title: 'On Board Screen',
          }}
        />
        <Stack.Screen
          name="Welcome"
          component={WelcomeScreen}
          options={{
            title: 'Welcome',
          }}
        />
        <Stack.Screen
          name="SignIn"
          component={SignInScreen}
          options={{
            title: 'SignIn',
          }}
        />
        <Stack.Screen
          name="SignInVerification"
          component={SignInVerificationScreen}
          options={{
            title: 'SignInVerification',
          }}
        />
        <Stack.Screen
          name="SignUp"
          component={SignUpScreen}
          options={{
            title: 'SignUp',
          }}
        />
        {/* <Stack.Screen
          name="RecoverAccount"
          component={RecoveryAccountScreen}
          options={{
            title: 'Recovery Account',
          }}
        /> */}
      </Stack.Navigator>
    </NavigationContainer>
  );
};
