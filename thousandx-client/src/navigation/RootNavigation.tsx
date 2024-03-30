import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {FC, PropsWithChildren} from 'react';
import {RouteProp, useNavigation} from '@react-navigation/native';
export type RootStackParamList = {
  Profile: undefined;
  EditProfileScreen: undefined;
  TaskerProfile: undefined;
  Scheduling: undefined;
  ManageScreen: undefined;
  BookingDetails: {bookingId: string};
  TrackService: {bookingId: string};
  OrderInvoice: {invoiceId: string};
  LanguageSelectionScreen: undefined;
  Tab: undefined;
  Notification: undefined;
  Explore: {mainCategory: string; subCategory: string};
  SignUp: undefined;
  SignIn: undefined;
  RecoverAccount: undefined;
  EmailVerification: {mail: string};
  ResetMobile: undefined;
  SelectArea: {phone: string};
  Welcome: undefined;
  Verification: {phone: string; mode: 'login' | 'signup'};
  SplashScreen1: undefined;
  SplashScreen2: undefined;
  SplashScreen3: undefined;
  Service_Filter: undefined;
  Setting: undefined;
  Splash: undefined;
  AddressFormScreen: undefined;
  ChatScreen: undefined;
  ChatDisplayScreen: {otherUser: string};
};

export type NavigationHookType = NativeStackNavigationProp<RootStackParamList>;

export type ScreenProps<RouteName extends keyof RootStackParamList> =
  PropsWithChildren<{
    route: RouteProp<RootStackParamList, RouteName>;
  }>;

export type Screen<RouteName extends keyof RootStackParamList> = FC<
  ScreenProps<RouteName>
>;

export const useNav = () => useNavigation<NavigationHookType>();
