import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {RootStackParamList} from './RootNavigation';
import {EditProfile} from '../screens/my-profile/EditProfile.tsx';
import ProfileScreen from '../screens/my-profile/ProfileScreen.tsx';
import AddressManage from '../screens/my-profile/AddressManage.tsx';
import LanguageSelectionScreen from '../screens/my-profile/LanguageSelectionScreen.tsx';
import {BookingDetailsScreen} from '../screens/bookingDetails/BookingDetailsScreen.tsx';
import OrderInvoiceScreen from '../screens/order-invoice/OrderInvoiceScreen.tsx';
import TrackServiceScreen from '../screens/track-service-tatus/TrackServiceScreen.tsx';
import {TabNavigator} from '../navigation/TabNavigator.tsx';
import {NotificationScreen} from '../screens/notification/NotificationScreen.tsx';
import {ExploreScreen} from '../screens/explore/ExploreScreen.tsx';
import {SignUpScreen} from '../screens/signup/SignUpScreen.tsx';
import {SelectAreaScreen} from '../screens/area/SelectAreaScreen.tsx';
import {WelcomeScreen} from '../screens/welcome/WelcomeScreen.tsx';
import {VerificationScreen} from '../screens/verification/VerificationScreen.tsx';
import {SignInScreen} from '../screens/signin/SignInScreen.tsx';
import {ServiceFilterScreen} from '../screens/filter/ServiceFilterScreen.tsx';
import {Colors} from '../utils/Colors.ts';
import {SchedulingScreen} from '../screens/tasker-profile/SchedulingScreen.tsx';
import Settings from '../screens/my-profile/Settings.tsx';
import {PaymentMethodScreen} from '../screens/payment-methods/PaymentMethodsScreen.tsx';
import {CompletedOrderScreen} from '../screens/order-completed/CompletedOrderScreen.tsx';
import {SelectAddressScreen} from '../screens/select-address/SelectAddressScreen.tsx';
import {RecoveryAccountScreen} from '../screens/account-recovery/RecoveryAccountScreen.tsx';
import {EmailVerificationScreen} from '../screens/account-recovery/EmailVerificationScreen.tsx';
import {ResetMobileScreen} from '../screens/account-recovery/ResetMobileScreen.tsx';
import {ChatScreen} from '../screens/chat/ChatScreen.tsx';
import {AddressFormScreen} from '../screens/my-profile/AddressFormScreen.tsx';
import {OnboardingScreen} from '../screens/splash/OnBoardingScreen.tsx';
import {SplashScreen} from '../screens/splash/SplashScreen.tsx';
import {TaskerProfileScreen} from '../screens/tasker-profile/TaskerProfileScreen.tsx';
import {useTranslation} from 'react-i18next';
import PrivacyPolicyScreen from '../screens/my-profile/PrivacyPolicyScreen.tsx';
import TermsOfUseScreen from '../screens/my-profile/TermOfUseScreen.tsx';
import FAQScreen from '../screens/my-profile/FAQScreen.tsx';
import {RatingScreen} from '../screens/rating/RatingScreen.tsx';
import {CompletedBookingDetailsScreen} from '../screens/bookingDetails/CompletedBookingDetailsScreen.tsx';
import {BookingsHistoryScreen} from '../screens/bookings/BookingsHistoryScreen.tsx';
import {QuotationScreen} from '../screens/quotation/QuotationScreen.tsx';
import {OnlinePayment} from '../screens/onlinePayment/PaymentScreen.tsx';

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
            color: Colors.PrimaryBlack,
          },
          // statusBarColor: Colors.PrimaryWhite,
          // statusBarStyle: 'dark',
        }}>
        <Stack.Screen
          name="Tab"
          component={TabNavigator}
          options={{
            headerShown: false,
            // statusBarColor: Colors.SecondaryBlue,
            // statusBarStyle: 'light',
            animation: 'slide_from_bottom',
          }}
        />
        <Stack.Screen name="Profile" component={ProfileScreen} />
        <Stack.Screen
          name="EditProfileScreen"
          component={EditProfile}
          options={{title: t('Edit Profile'), animation: 'slide_from_right'}}
        />
        <Stack.Screen
          name="AddressManage"
          component={AddressManage}
          options={{title: t('Manage Address'), animation: 'slide_from_right'}}
        />
        <Stack.Screen
          name="LanguageSelectionScreen"
          component={LanguageSelectionScreen}
          options={{title: t('Language'), animation: 'slide_from_right'}}
        />
        <Stack.Screen
          name="Splash"
          component={SplashScreen}
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="Notification"
          component={NotificationScreen}
          options={{animation: 'fade_from_bottom'}}
        />
        <Stack.Screen
          name="Explore"
          component={ExploreScreen}
          options={{headerShown: false, animation: 'fade_from_bottom'}}
        />
        <Stack.Screen
          name="Service_Filter"
          component={ServiceFilterScreen}
          options={{headerShown: true, animation: 'slide_from_bottom'}}
        />
        <Stack.Screen
          name="OnBoarding"
          component={OnboardingScreen}
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="SignIn"
          component={SignInScreen}
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="SignUp"
          component={SignUpScreen}
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="RecoverAccount"
          component={RecoveryAccountScreen}
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="EmailVerification"
          component={EmailVerificationScreen}
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="ResetMobile"
          component={ResetMobileScreen}
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="SelectArea"
          component={SelectAreaScreen}
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="Welcome"
          component={WelcomeScreen}
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="Verification"
          component={VerificationScreen}
          options={{
            title: t('Mobile Verification'),
          }}
        />
        <Stack.Screen
          name="BookingDetails"
          component={BookingDetailsScreen}
          options={{
            animation: 'slide_from_right',
            title: t('Booking Details'),
          }}
        />
        <Stack.Screen
          name="CompletedBookingDetails"
          component={CompletedBookingDetailsScreen}
          options={{
            animation: 'slide_from_right',
            title: t('Booking Details '),
          }}
        />
        <Stack.Screen
          name="BookingsHistory"
          component={BookingsHistoryScreen}
          options={{
            animation: 'slide_from_right',
            headerShown: true,
            headerShadowVisible: false,
          }}
        />
        <Stack.Screen
          name="Scheduling"
          component={SchedulingScreen}
          options={{
            title: t('New Booking'),
            animation: 'slide_from_right',
            headerShadowVisible: false,
          }}
        />

        <Stack.Screen
          name="OrderInvoice"
          component={OrderInvoiceScreen}
          options={{
            animation: 'slide_from_right',
            title: t('Invoice'),
          }}
        />
        <Stack.Screen
          name="TrackService"
          component={TrackServiceScreen}
          options={{
            title: t('TrackService'),
          }}
        />
        <Stack.Screen
          name="PaymentMethod"
          component={PaymentMethodScreen}
          options={{
            title: t('Payment Method'),
            animation: 'slide_from_right',
          }}
        />
        <Stack.Screen
          name="CompletedOrder"
          component={CompletedOrderScreen}
          options={{
            animation: 'slide_from_right',
            title: t('Booking Completed'),
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="SelectAddress"
          component={SelectAddressScreen}
          options={{
            title: t('Select Address'),
            animation: 'slide_from_right',
          }}
        />
        <Stack.Screen name="ChatScreen" component={ChatScreen} />
        <Stack.Screen
          name="TaskerProfile"
          component={TaskerProfileScreen}
          options={{
            title: t('Tasker Profile'),
            animation: 'slide_from_right',
          }}
        />
        <Stack.Screen name="Setting" component={Settings} />
        <Stack.Screen
          name="AddressFormScreen"
          component={AddressFormScreen}
          options={{
            title: t('Address Form'),
            animation: 'slide_from_right',
          }}
        />
        <Stack.Screen
          name="PrivacyPolicyScreen"
          component={PrivacyPolicyScreen}
          options={{
            title: t('Privacy & Data Policy'),
            animation: 'slide_from_right',
          }}
        />
        <Stack.Screen
          name="TermOfUseScreen"
          component={TermsOfUseScreen}
          options={{
            title: t('Terms of use'),
            animation: 'slide_from_right',
          }}
        />
        <Stack.Screen
          name="FAQScreen"
          component={FAQScreen}
          options={{
            title: t('Help & FAQ'),
            animation: 'slide_from_right',
          }}
        />
        <Stack.Screen
          name="RatingScreen"
          component={RatingScreen}
          options={{
            animation: 'slide_from_right',
            title: t('Add Review'),
          }}
        />
        <Stack.Screen
          name="Quotation"
          component={QuotationScreen}
          options={{
            animation: 'slide_from_right',
            title: t('Quotation'),
          }}
        />
        <Stack.Screen
          name="Payment"
          component={OnlinePayment}
          options={{
            animation: 'slide_from_right',
            title: t('Online Payment'),
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};
