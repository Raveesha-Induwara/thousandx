import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {FC, PropsWithChildren} from 'react';
import {RouteProp, useNavigation} from '@react-navigation/native';
export type RootStackParamList = {
  Login: undefined;
  Sample: {username: string; password: string};
  TabNavigator: undefined;
  profile: undefined;
  EditProfileScreen: undefined;
  TaskerProfile: undefined;
  Scheduling: undefined;
  ManageScreen: undefined;
  BookingDetails: {id: number};
  TrackService: {orderId: number};
  OrderInvoice: {invoiceId: number};
  LanguageSelectionScreen: undefined;
  Tab: undefined;
  Notification: undefined;
  Explore: undefined;
  SignUp: undefined;
  SignIn: undefined;
  SelectArea: undefined;
  Welcome: undefined;
  Verification: undefined;
  SplashScreen1: undefined;
  SplashScreen2: undefined;
  SplashScreen3: undefined;
  Service_Filter: undefined;
  Setting: undefined;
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
