import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {FC, PropsWithChildren} from 'react';
import {RouteProp, useNavigation} from '@react-navigation/native';
export type RootStackParamList = {
  //   Profile: undefined;
  //   EditProfileScreen: undefined;
  //   TaskerProfile: undefined;
  //   Scheduling: undefined;
  //   AddressManage: undefined;
  //   TrackService: {bookingId: string};
  //   OrderInvoice: {invoiceId: string};
  //   LanguageSelectionScreen: undefined;
  //   Notification: undefined;
  ChatScreen: {phone: string};
  ChatList: {phone: string};
  Tab: {role: 'individual' | 'business'};
  TaskDetails: {taskId: string};
  Splash: undefined;
  OnBoarding: undefined;
  Welcome: undefined;
  SignIn: undefined;
  SignUp: undefined;
  SelectRole: undefined;
  // TabNavigator: {role: 'individual' | 'business'};
  Profile: {role: 'individual' | 'business'};
  IndividualServiceDetails: undefined;
  BusinessServiceDetails: undefined;
  SignUpForm: {role: 'individual' | 'business'};
  Verification: {phone: string; mode: 'login' | 'signup'};
  ServiceDetails:undefined;

  // };
  // RecoverAccount: undefined;
  // EmailVerification: {mail: string};
  // ResetMobile: undefined;
  // Review: undefined;
  //   ChatScreen: undefined;
  //   PaymentMethod: undefined;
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
