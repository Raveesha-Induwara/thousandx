import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {RootStackParamList} from './RootNavigation';
import { Colors } from '../utils/Colors';
//screens
import { WelcomeScreen } from '../screens/welcome/WelcomeScreen';
import { SignUpScreen } from '../screens/signup/SignUpScreen';
import {SignInScreen} from '../screens/signin/SignInScreen';
import DetailedFormScreen from '../screens/detailedform/DetailedFormScreen';
import { OnboardingScreen } from '../screens/splash/OnBoardingScreen';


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
        {/* <Stack.Screen
          name="Tab"
          component={TabNavigator}
          options={{animation: 'slide_from_bottom'}}
        />
        <Stack.Screen name="Profile" component={ProfileScreen} />
        <Stack.Screen name="EditProfileScreen" component={EditProfile} />
        <Stack.Screen name="AddressManage" component={AddressManage} />
        <Stack.Screen
          name="LanguageSelectionScreen"
          component={LanguageSelectionScreen}
        />
        <Stack.Screen name="Splash" component={SplashScreen} />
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
          name="Service_Filter"
          component={ServiceFilterScreen}
          options={{animation: 'slide_from_right'}}
        /> */}
        <Stack.Screen
          name="OnBoarding"
          component={OnboardingScreen}
          options={{
            title: 'On Board Screen',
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
          name="SignUp"
          component={SignUpScreen}
          options={{
            title: 'SignUp',
          }}
        />
         <Stack.Screen
          name="DetailedForm"
          component={DetailedFormScreen}
          options={{
            title: 'DetailedForm',
          }}
        />
        {/* <Stack.Screen
          name="RecoverAccount"
          component={RecoveryAccountScreen}
          options={{
            title: 'Recovery Account',
          }}
        /> */}
        {/* <Stack.Screen
          name="EmailVerification"
          component={EmailVerificationScreen}
          options={{
            title: 'Email verification',
          }}
        /> */}
        {/* <Stack.Screen
          name="ResetMobile"
          component={ResetMobileScreen}
          options={{
            title: 'SignIn',
          }}
        /> */}
        {/* <Stack.Screen
          name="SelectArea"
          component={SelectAreaScreen}
          options={{
            title: 'Select Area',
          }}
        /> */}
        <Stack.Screen
          name="Welcome"
          component={WelcomeScreen}
          options={{
            title: 'Welcome',
          }}
        />
        {/* <Stack.Screen
          name="Verification"
          component={VerificationScreen}
          options={{
            title: 'Verification Screen',
          }}
        /> */}
        {/* <Stack.Screen
          name="BookingDetails"
          component={BookingDetailsScreen}
          options={{
            title: 'BookingDetails',
          }}
        />
        <Stack.Screen
          name="TaskerProfile"
          component={TaskerProfileScreen}
          options={{
            title: 'TaskerProfile',
          }}
        />
        <Stack.Screen
          name="Scheduling"
          component={SchedulingScreen}
          options={{
            title: 'Scheduling',
          }}
        />

        <Stack.Screen
          name="OrderInvoice"
          component={OrderInvoiceScreen}
          options={{
            title: 'OrderInvoice',
          }}
        />
        <Stack.Screen
          name="TrackService"
          component={TrackServiceScreen}
          options={{
            title: 'TrackService',
          }}
        />
        <Stack.Screen
          name="PaymentMethod"
          component={PaymentMethodScreen}
          options={{
            title: 'PaymentMethod',
          }}
        />
        <Stack.Screen
          name="CompletedOrder"
          component={CompletedOrderScreen}
          options={{
            title: 'PaymentMethod',
          }}
        />

        <Stack.Screen
          name="Review"
          component={ReviewScreen}
          options={{
            title: 'Review',
          }}
        />
        <Stack.Screen
          name="BookingInitiation"
          component={BookingInitiatingScreen}
          options={{
            title: 'BookingInitiation',
          }}
        />
        <Stack.Screen
          name="ChatScreen"
          component={ChatScreen}
          options={{
            title: 'ChatScreen',
          }}
        />
        <Stack.Screen name="Setting" component={Settings} />
        <Stack.Screen name="AddressFormScreen" component={AddressFormScreen} /> */}
      </Stack.Navigator>
    </NavigationContainer>
  );
};
