import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {FC, PropsWithChildren} from 'react';
import {RouteProp, useNavigation} from '@react-navigation/native';
export type RootStackParamList = {
  Profile: undefined;
  EditProfileScreen: undefined;
  AddressManage: undefined;
  BookingDetails: {bookingId: string};
  CompletedBookingDetails: {bookingId: string};
  BookingsHistory: undefined;
  TrackService: {bookingId: string};
  OrderInvoice: {invoice_id: string};
  LanguageSelectionScreen: undefined;
  PrivacyPolicyScreen: undefined;
  TermOfUseScreen: undefined;
  FAQScreen: undefined;
  Tab: undefined;
  Notification: undefined;
  Quotation: {quotation_id: string; tasker_id?: string; bookingStatus: string};
  Explore: {searchText?: any};
  Splash: undefined;
  OnBoarding: undefined;
  Welcome: undefined;
  SignUp: undefined;
  SignIn: undefined;
  Verification: {
    phone: string;
    mode: 'login' | 'signup';
    firstName?: any;
    lastName?: any;
  };
  RecoverAccount: undefined;
  EmailVerification: {mail: string};
  ResetMobile: undefined;

  SelectArea: {firstName: string; lastName: string};
  Service_Filter: undefined;
  Setting: undefined;
  AddressFormScreen: undefined;
  ChatScreen: {phone: string; name: string; imageUrl: any};
  ChatList: {phone: string};
  Review: undefined;
  RatingScreen: {bookingId: string; taskerId: string};

  TaskerProfile: {taskerID: string};
  Scheduling: {
    taskerID: string;
    date?: string;
    time?: string;
    description?: string;
    address?: string;
    paymentMethod?: string;
  };
  SelectAddress: {
    taskerID: string;
  };
  PaymentMethod: {
    taskerID: string;
    booking_id?: string;
    invoice_id?: string;
  };
  CompletedOrder: {orderID: string};
  Payment: {
    taskerID: string;
    orderID: string;
  };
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
