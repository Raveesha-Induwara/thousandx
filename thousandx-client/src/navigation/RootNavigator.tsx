import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {RootStackParamList} from './RootNavigation';
import {EditProfile} from '../screens/my-profile/EditProfile.tsx';
import ProfileScreen from '../screens/my-profile/ProfileScreen.tsx';
import AddressManage from '../screens/my-profile/AddressManage.tsx';
import LanguageSelectionScreen from '../screens/my-profile/LanguageSelectionScreen.tsx';
import {BookingDetailsScreen} from '../screens/bookingDetails/BookingDetailsScreen.tsx';
import OrderInvoiceScreen from '../screens/orderInvoice/OrderInvoiceScreen.tsx';
import TrackServiceScreen from '../screens/trackServiceStatus/TrackServiceScreen.tsx';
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
import {ReviewScreen} from '../screens/review/ReviewScreen.tsx';
import {BookingInitiatingScreen} from '../screens/booking-initiation/BookingInitiatingScreen.tsx';
import {RecoveryAccountScreen} from '../screens/account-recovery/RecoveryAccountScreen.tsx';
import {EmailVerificationScreen} from '../screens/account-recovery/EmailVerificationScreen.tsx';
import {ResetMobileScreen} from '../screens/account-recovery/ResetMobileScreen.tsx';
import ChatScreen from '../screens/chat/ChatScreen.tsx';
import {AddressFormScreen} from '../screens/my-profile/AddressFormScreen.tsx';
import {OnboardingScreen} from '../screens/splash/OnBoardingScreen.tsx';
import {SplashScreen} from '../screens/splash/SplashScreen.tsx';
import AddServiceRequiredAddressScreen from '../screens/booking-initiation/ServiceRequiredAddressScreen.tsx';
import {TaskerProfileScreen} from '../screens/tasker-profile/TaskerProfileScreen.tsx';
import {useTranslation} from 'react-i18next';
// import {FONT_FAMILY} from '../../App.tsx';

const Stack = createNativeStackNavigator<RootStackParamList>();

export const RootNavigator: React.FC = () => {
  const {t} = useTranslation();
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Tab"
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
            color: Colors.PrimaryBlack,
          },
          //statusBarColor: Colors.PrimaryBlue,
        }}>
        <Stack.Screen
          name="Tab"
          component={TabNavigator}
          options={{animation: 'slide_from_bottom', headerShown: false}}
        />
        <Stack.Screen name="Profile" component={ProfileScreen} />
        <Stack.Screen name="EditProfileScreen" component={EditProfile} />
        <Stack.Screen
          name="AddressManage"
          component={AddressManage}
          options={{title: t('Manage Address')}}
        />
        <Stack.Screen
          name="LanguageSelectionScreen"
          component={LanguageSelectionScreen}
          options={{title: t('Language')}}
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
        />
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
          name="RecoverAccount"
          component={RecoveryAccountScreen}
          options={{
            title: 'Recovery Account',
          }}
        />
        <Stack.Screen
          name="EmailVerification"
          component={EmailVerificationScreen}
          options={{
            title: 'Email verification',
          }}
        />
        <Stack.Screen
          name="ResetMobile"
          component={ResetMobileScreen}
          options={{
            title: 'SignIn',
          }}
        />
        <Stack.Screen
          name="SelectArea"
          component={SelectAreaScreen}
          options={{
            title: 'Select Area',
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
          name="Verification"
          component={VerificationScreen}
          options={{
            title: 'Verification Screen',
          }}
        />
        <Stack.Screen
          name="BookingDetails"
          component={BookingDetailsScreen}
          options={{
            title: t('Booking Details'),
          }}
        />
        <Stack.Screen
          name="Scheduling"
          component={SchedulingScreen}
          options={{
            //headerShown:true,
            title: 'Date & Time',
            headerTitleAlign: 'center',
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
            //headerShown:true,
            title: 'Payment Method',
            headerTitleAlign: 'center',
          }}
        />
        <Stack.Screen
          name="CompletedOrder"
          component={CompletedOrderScreen}
          options={{
            //headerShown:true,
            title: 'Booking Completed',
            headerTitleAlign: 'center',
          }}
        />

        <Stack.Screen
          name="Review"
          component={ReviewScreen}
          options={{
            //headerShown:true,
            title: 'Card Details',
            headerTitleAlign: 'center',
          }}
        />
        <Stack.Screen
          name="BookingInitiation"
          component={BookingInitiatingScreen}
          options={{
            //headerShown:true,
            title: 'Booking',
            headerTitleAlign: 'center',
          }}
        />
        <Stack.Screen
          name="ChatScreen"
          component={ChatScreen}
          options={{
            title: 'ChatScreen',
          }}
        />

        <Stack.Screen
          name="AddServiceRequiredAddress"
          component={AddServiceRequiredAddressScreen}
          options={{
            title: 'AddServiceRequiredAddress',
          }}
        />

        <Stack.Screen
          name="TaskerProfile"
          component={TaskerProfileScreen}
          options={{
            //headerShown:true,
            title: 'Tasker Profile',
            headerTitleAlign: 'center',
          }}
        />
        <Stack.Screen name="Setting" component={Settings} />
        <Stack.Screen name="AddressFormScreen" component={AddressFormScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};
