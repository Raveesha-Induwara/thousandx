// RootNavigator.js
import {NavigationContainer} from '@react-navigation/native';
import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {RootStackParamList} from './RootNavigation';
import EditProfile from '../screens/my-profile/EditProfile.tsx'; // Import the Edit Profile Screen
import ProfileScreen from '../screens/my-profile/ProfileScreen.tsx'; // Import the My Profile Screen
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
import {SplashScreen1} from '../screens/splash/SplashScreen1.tsx';
import {SplashScreen2} from '../screens/splash/SplashScreen2.tsx';
import {SplashScreen3} from '../screens/splash/SplashScreen3.tsx';
import {ServiceFilterScreen} from '../screens/filter/ServiceFilterScreen.tsx';
import {Colors} from '../utils/Colors.ts';
import {TaskerProfileScreen} from '../screens/TaskerProfile/TaskerProfileScreen.tsx';
import {SchedulingScreen} from '../screens/TaskerProfile/SchedulingScreen.tsx';
import Settings from '../screens/my-profile/Settings.tsx';
import {PaymentMethodScreen} from '../screens/payment-methods/PaymentMethodsScreen.tsx';
import {CompletedOrderScreen} from '../screens/order-completed/CompletedOrderScreen.tsx';
import {ReviewScreen} from '../screens/review/ReviewScreen.tsx';
import {BookingInitiatingScreen} from '../screens/booking-initiation/BookingInitiatingScreen.tsx';
import { RecoveryAccountScreen } from '../screens/account-recovery/RecoveryAccountScreen.tsx';
import { EmailVerificationScreen } from '../screens/account-recovery/EmailVerificationScreen.tsx';
import { ResetMobileScreen } from '../screens/account-recovery/ResetMobileScreen.tsx';
import ChatScreen from '../screens/chat/ChatScreen.tsx';
import AddressFormScreen from '../screens/my-profile/AddressFormScreen.tsx';
import { SplashScreen } from '../screens/splash/SplashScreen.tsx';
import AddServiceRequiredAddressScreen from '../screens/booking-initiation/ServiceRequiredAddressScreen.tsx';
// import {FONT_FAMILY} from '../../App.tsx';

const Stack = createNativeStackNavigator<RootStackParamList>();

export const RootNavigator: React.FC = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="TaskerProfile"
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
        <Stack.Screen name="Profile" component={ProfileScreen} />
        {/*Screen Added */}
        <Stack.Screen name="EditProfileScreen" component={EditProfile} />
        <Stack.Screen name="ManageScreen" component={AddressManage} />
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
        />
        <Stack.Screen
          name="SplashScreen1"
          component={SplashScreen1}
          options={{
            title: 'SplashScreen1',
          }}
        />
        <Stack.Screen
          name="SplashScreen2"
          component={SplashScreen2}
          options={{
            title: 'SplashScreen2',
            animation: 'slide_from_right',
          }}
        />
        <Stack.Screen
          name="SplashScreen3"
          component={SplashScreen3}
          options={{
            title: 'SplashScreen3',
            animation: 'slide_from_right',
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

        <Stack.Screen
          name="AddServiceRequiredAddress"
          component={AddServiceRequiredAddressScreen}
          options={{
            title: 'AddServiceRequiredAddress',
          }}
        />
        <Stack.Screen name="Setting" component={Settings} />
        <Stack.Screen name="AddressFormScreen" component={AddressFormScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};
