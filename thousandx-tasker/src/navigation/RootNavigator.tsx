import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {RootStackParamList} from './RootNavigation';
import {Colors} from '../utils/Colors';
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
import CreateInvoiceScreen from '../screens/create-invoice/CreateInvoiceScreen';
import QuotationFormScreen from '../screens/quotation/QuotationFormScreen';
import {BusinessDetailsScreen} from '../screens/profile/BusinessDetailsScreen';
import {FinancialDetailsScreen} from '../screens/profile/FinancialDetailsScreen';
import {EditFinancialDetailsScreen} from '../screens/profile/EditFinancialDetails';
import LanguageSelectionScreen from '../screens/profile/LanguageSelectionScreen';
import {PersonalDetailsScreen} from '../screens/profile/PersonalDetailsScreen';
import {ReviewScreen} from '../screens/profile/ReviewScreen';
import {ContactUsScreen} from '../screens/profile/ContactUsScreen'
import {ServiceDetailsScreen} from '../screens/profile/ServiceDetailsScreen';
import {TaskDetailsScreen} from '../screens/task-details/TaskDetailsScreen';
import {TaskHistoryScreen} from '../screens/tasks/TaskHistoryScreen';
import {CompletedTaskDetailsScreen} from '../screens/task-details/CompletedTaskDetailsScreen';
import InvoiceScreen from '../screens/invoice/InvoiceScreen';
import {SignUpComplete} from '../screens/signup/SignUpComplete';
import {NotificationScreen} from '../screens/notification/NotificationScreen';
import {TaskCompletedScreen} from '../screens/taskCompleted/TaskCompletedScreen';
import PrivacyPolicyScreen from '../screens/profile/PrivacyPolicyScreen';
import TermsOfUseScreen from '../screens/profile/TermsOfUsescreen';

const Stack = createNativeStackNavigator<RootStackParamList>();

export const RootNavigator: React.FC = () => {
  const {t} = useTranslation();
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
            fontWeight: '500',
          },
          // statusBarColor: Colors.PrimaryWhite,
          // statusBarStyle: 'dark',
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
          name="SignUpComplete"
          component={SignUpComplete}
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
          }}
        />
        <Stack.Screen
          name="Tab"
          component={TabNavigator}
          options={{
            headerShown: false,
            // statusBarColor: Colors.PrimaryWhite,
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
          name="TaskCompleted"
          component={TaskCompletedScreen}
          options={{
            animation: 'slide_from_right',
            headerShown: false,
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

        <Stack.Screen name="ChatScreen" component={ChatScreen} />
        <Stack.Screen
          name="BusinessDetails"
          component={BusinessDetailsScreen}
          options={{
            title: t('Edit Profile'),
          }}
        />
        <Stack.Screen
          name="ContactUs"
          component={ContactUsScreen}
          options={{
            title: t('Contact Us'),
          }}
        />
        <Stack.Screen
          name="CreateInvoice"
          component={CreateInvoiceScreen}
          options={{
            animation: 'slide_from_right',
            title: t('Create Invoice'),
          }}
        />
        <Stack.Screen
          name="Invoice"
          component={InvoiceScreen}
          options={{
            headerBackVisible: false,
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
            title: t('Edit Profile'),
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
          options={{
            title: t('Service Details'),
          }}
        />

        <Stack.Screen
          name="QuotationFormScreen"
          component={QuotationFormScreen}
          options={{
            title: t('Quotation'),
            animation: 'slide_from_right',
          }}
        />

        <Stack.Screen
          name="Notification"
          component={NotificationScreen}
          options={{title: t('Notification'), animation: 'fade_from_bottom'}}
        />

        <Stack.Screen
          name="PrivacypolicyScreen"
          component={PrivacyPolicyScreen}
          options={{
            title: t('Privacy & Data Policy'),
            animation: 'slide_from_right',
          }}
        />

        <Stack.Screen
          name="TermsOfUseScreen"
          component={TermsOfUseScreen}
          options={{
            title: t('Terms of Use'),
            animation: 'slide_from_right',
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
