import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {FC, PropsWithChildren} from 'react';
import {RouteProp, useNavigation} from '@react-navigation/native';
export type RootStackParamList = {
  Profile: undefined;
  EditProfileScreen: undefined;
  Scheduling: undefined;
  AddressManage: undefined;
  BookingDetails: {bookingId: string};
  TrackService: {bookingId: string};
  OrderInvoice: {invoiceId: string};
  LanguageSelectionScreen: undefined;
  PrivacyPolicyScreen: undefined;
  TermOfUseScreen: undefined;
  FAQScreen: undefined;
  Tab: undefined;
  Notification: undefined;

  Explore: {mainCategory?: string; subCategory?: string};
  Splash: undefined;
  OnBoarding: undefined;
  Welcome: undefined;
  SignUp: undefined;
  SignIn: undefined;
  Verification: {phone: string; mode: 'login' | 'signup'};
  RecoverAccount: undefined;
  EmailVerification: {mail: string};
  ResetMobile: undefined;

  SelectArea: undefined;
  Service_Filter: undefined;
  Setting: undefined;
  AddressFormScreen: undefined;
  ChatScreen: {currentUser: string; otherUser: string};
  ChatList: {otherUser: string};
  Review: undefined;
  BookingInitiation: undefined;

  PaymentMethod: undefined;
  CompletedOrder: undefined;
  TaskerProfile: {taskerID: string};
  Test: undefined;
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
