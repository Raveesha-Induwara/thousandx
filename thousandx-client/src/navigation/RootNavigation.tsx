import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {FC, PropsWithChildren} from 'react';
import {RouteProp, useNavigation} from '@react-navigation/native';
export type RootStackParamList = {
  Profile: undefined;
  EditProfileScreen: undefined;
  TaskerProfile: undefined;
  Scheduling: undefined;
  AddressManage: undefined;
  BookingDetails: {bookingId: string};
  TrackService: {bookingId: string};
  OrderInvoice: {invoiceId: string};
  LanguageSelectionScreen: undefined;
  Tab: undefined;
  Notification: undefined;
  Explore: {mainCategory: string; subCategory: string};
  Splash: undefined;
  OnBoarding: undefined;
  Welcome: undefined;
  SignUp: undefined;
  SignIn: undefined;
  Verification: {phone: string; mode: 'login' | 'signup'};
  RecoverAccount: undefined;
  EmailVerification: {mail: string};
  ResetMobile: undefined;
  SelectArea: {phone: string};
  Service_Filter: undefined;
  Setting: undefined;
  AddressFormScreen: undefined;
  Review: undefined;
  BookingInitiation: undefined;
  //ServiceCard: {id:string, category:string, image_link:ImageProps, average_rating:string, no_of_reviews:string};
  ChatScreen: undefined;
  PaymentMethod: undefined;
  CompletedOrder: undefined;
  AddServiceRequiredAddress: undefined;
  TaskerProfile2: undefined;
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
