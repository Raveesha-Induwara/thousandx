import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {RootStackParamList} from './RootNavigation';
import {Colors} from '../utils/Colors';
//screens
import {WelcomeScreen} from '../screens/welcome/WelcomeScreen';
import {SignUpRoleScreen} from '../screens/signup/SignUpRoleScreen';
import {SignUpMobileNumberScreen} from '../screens/signup/SignUpMobileNumberScreen';
import {SignInScreen} from '../screens/signin/SignInScreen';
import {OnboardingScreen} from '../screens/splash/OnBoardingScreen';
import {SignUpFormScreen} from '../screens/signup/SignUpFormScreen';
import {VerificationScreen} from '../screens/mobile-verfication/verificationScreen';
import {SplashScreen} from '../screens/splash/SplashScreen';
import {TabNavigator} from './TabNavigator';
import {TestScreen} from '../screens/Test/TestScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();

export const RootNavigator: React.FC = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Splash"
        screenOptions={{
          headerShown: true,
          headerStyle: {
            backgroundColor: Colors.PrimaryWhite,
          },

          headerShadowVisible: true,
          headerTintColor: Colors.PrimaryBlack,
          headerTitleAlign: 'center',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
          //statusBarColor: Colors.PrimaryBlue,
        }}>
        <Stack.Screen name="Test" component={TestScreen} />
        <Stack.Screen
          name="OnBoarding"
          component={OnboardingScreen}
          options={{
            title: 'On Board Screen',
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="Splash"
          component={SplashScreen}
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="Welcome"
          component={WelcomeScreen}
          options={{
            title: 'Welcome',
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="SignIn"
          component={SignInScreen}
          options={{
            title: 'SignIn',
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="SignUpRole"
          component={SignUpRoleScreen}
          options={{
            headerShown: false,
            title: 'SignUp',
          }}
        />
        <Stack.Screen
          name="SignUpMobile"
          component={SignUpMobileNumberScreen}
          options={{
            headerShown: false,
            title: 'SignUp',
          }}
        />
        <Stack.Screen
          name="SignUpForm"
          component={SignUpFormScreen}
          options={{
            title: 'SignUp Form',
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="Verification"
          component={VerificationScreen}
          options={{
            title: 'Mobile Verification',
            headerShown: true,
            headerTitleAlign: 'left',
          }}
        />
        <Stack.Screen
          name="Tab"
          component={TabNavigator}
          options={{
            headerShown: false,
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
