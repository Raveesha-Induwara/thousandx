import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootStackParamList } from './RootNavigation';
import { Colors } from '../utils/Colors';
//screens
import {WelcomeScreen} from '../screens/welcome/WelcomeScreen';
import {SelectRoleScreen} from '../screens/signup/SelectRoleScreen';
import {SignUpScreen} from '../screens/signup/SignUpScreen';
import {SignInScreen} from '../screens/signin/SignInScreen';
import {OnboardingScreen} from '../screens/splash/OnBoardingScreen';
import {SignUpFormScreen} from '../screens/signup/SignUpFormScreen';
import {VerificationScreen} from '../screens/mobile-verfication/verificationScreen';
import {SplashScreen} from '../screens/splash/SplashScreen';
import {TabNavigator} from './TabNavigator';
import {TestScreen} from '../screens/Test/TestScreen';
import {useTranslation} from 'react-i18next';
import {ChatScreen} from '../screens/chat/ChatScreen';
import BookingInvoiceScreen from '../screens/booking-invoice/BookingInvoiceScreen';
import {EditProfileScreen} from '../screens/profile/EditProfile';
import {FinancialDetailsScreen} from '../screens/profile/FinancialDetailsScreen';
import {EditFinancialDetailsScreen} from '../screens/profile/EditFinancialDetails';
import LanguageSelectionScreen from '../screens/profile/LanguageSelectionScreen';
import {PersonalDetailsScreen} from '../screens/profile/PersonalDetailsScreen';
import {ReviewScreen} from '../screens/profile/ReviewScreen';
import {ServiceDetailsScreen} from '../screens/profile/ServiceDetails';
import { ProfileScreen } from '../screens/profile/ProfileScreen';
import { IndividualServiceDetailsScreen } from '../screens/profile/IndividualServiceDetailsScreen';
import { BusinessServiceDetailsScreen } from '../screens/profile/BusinessServiceDetailsScreen';
import {TaskDetailsScreen} from '../screens/task-details/TaskDetailsScreen';
import { TaskHistoryScreen } from '../screens/tasks/TaskHistoryScreen';
import { CompletedTaskDetailsScreen } from '../screens/task-details/CompletedTaskDetailsScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();

export const RootNavigator: React.FC = () => {
  const { t } = useTranslation();
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Welcome"
        screenOptions={{
          headerShown: true,
          headerStyle: {
            backgroundColor: Colors.PrimaryWhite,
          },

          headerShadowVisible: true,
          headerTintColor: Colors.PrimaryBlack,
          headerTitleAlign: 'center',
          headerTitleStyle: {
            fontWeight: '500',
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
          name="SelectRole"
          component={SelectRoleScreen}
          options={{
            headerShown: false,
            title: 'SignUp',
          }}
        />
        <Stack.Screen
          name="SignUp"
          component={SignUpScreen}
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
        <Stack.Screen
          name="TaskHistory"
          component={TaskHistoryScreen}
          options={{
            animation: 'slide_from_right',
            headerTitle: 'History',
          }}
        />
        <Stack.Screen
          name="TaskDetails"
          component={TaskDetailsScreen}
          options={{
            animation: 'slide_from_right',
            headerTitle: 'Task Details',
          }}
        />

<Stack.Screen
          name="CompletedTaskDetails"
          component={CompletedTaskDetailsScreen}
          options={{
            animation: 'slide_from_right',
            headerTitle: 'Task Details',
          }}
        />

        <Stack.Screen
          name="ChatScreen"
          component={ChatScreen}
          options={{
            title: t('Chat'),
          }}
        />
        <Stack.Screen
          name="EditProfile"
          component={EditProfileScreen}
          options={{
            title: t('Edit Profile'),
          }}
        />
        <Stack.Screen
          name="BookingInvoice"
          component={BookingInvoiceScreen}
          options={{
            animation: 'slide_from_right',
            title: t('Invoice'),
          }}
        />
        <Stack.Screen
          name="FinancialDetails"
          component={FinancialDetailsScreen}
          options={{
            title: t('Financial Details'),
            animation: 'slide_from_right',
          }}
        />
        <Stack.Screen
          name="EditFinancialDetails"
          component={EditFinancialDetailsScreen}
          options={{
            title: t('Financial Details'),
          }}
        />
        <Stack.Screen
          name="LanguageSelectionScreen"
          component={LanguageSelectionScreen}
          options={{title: t('Language')}}
        />
        <Stack.Screen
          name="PersonalDetails"
          component={PersonalDetailsScreen}
          options={{
            title: t('Personal Details'),
            animation: 'slide_from_right',
          }}
        />
        <Stack.Screen
          name="Reviews"
          component={ReviewScreen}
          options={{title: t('Reviews & Ratings')}}
        />
        <Stack.Screen
          name="ServiceDetails"
          component={ServiceDetailsScreen}
          options={{title: t('Service Details'), animation: 'slide_from_right'}}
        />
        {/* <Stack.Screen
          name="ServiceDetails"
          component={ServiceDetailsScreen}
          options={{
            title: t('Service Details'),
          }}
        /> */}
        <Stack.Screen
          name="IndividualServiceDetails"
          component={IndividualServiceDetailsScreen}
          options={{
            title: t('Individual Service Details'),
          }}
        />
        <Stack.Screen
          name="BusinessServiceDetails"
          component={BusinessServiceDetailsScreen}
          options={{
            title: t('Business Service Details'),
          }}
        />
        {/* <Stack.Screen
          name="Profile"
          component={ProfileScreen}
          options={{
            title: t('Service Details'),
          }}
        /> */}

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
