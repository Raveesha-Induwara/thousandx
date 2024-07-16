import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {FC, PropsWithChildren} from 'react';
import {RouteProp, useNavigation} from '@react-navigation/native';
export type RootStackParamList = {
  CreateInvoice: {
    booking_id: string;
    client_id: string;
    tasker_id: string;
    quotation_id?: string;
    bookingStatus: string;
  };
  Invoice: {invoice_id: string};
  QuotationFormScreen: {
    booking_id: string;
    quotation_id?: string;
    bookingStatus: string;
    client_id: string;
  };
  ChatScreen: {phone: string; name: string; imageUrl: string};
  ChatList: {phone: string};
  Tab: undefined;
  TaskHistory: undefined;
  TaskCompleted: undefined;
  TaskDetails: {taskId: string};
  CompletedTaskDetails: {taskId: string};
  Splash: undefined;
  OnBoarding: undefined;
  Welcome: undefined;
  SignIn: undefined;
  SignUp: undefined;
  SignUpComplete: {details: any};
  SelectRole: {phone: string};
  BusinessDetails: undefined;
  ServiceDetails: undefined;
  SignUpForm: {role: 'individual' | 'business'; phone: string};
  Verification: {phone: string; mode: 'login' | 'signup'};
  EditProfile: undefined;
  FinancialDetails: undefined;
  EditFinancialDetails: undefined;
  LanguageSelectionScreen: undefined;
  PersonalDetails: undefined;
  PrivacypolicyScreen: undefined;
  TermsOfUseScreen: undefined;
  ContactUs: undefined;
  Reviews: undefined;
  Notification: undefined;
  //   TrackService: {bookingId: string};
  //   Notification: undefined;
  // RecoverAccount: undefined;
  // EmailVerification: {mail: string};
  // ResetMobile: undefined;
  // PaymentMethod: undefined;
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
