import {NavigationContainer} from '@react-navigation/native';
import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {RootStackParamList} from './RootNavigation';
import {LoginScreen} from '../screens/login/LoginScreen.tsx';
import {SampleScreen} from '../screens/Sample/SampleScreen.tsx';
import {BookingDetailsScreen} from '../screens/bookingDetails/BookingDetailsScreen.tsx';
import OrderInvoiceScreen from '../screens/orderInvoice/OrderInvoiceScreen.tsx';
import TrackServiceScreen from '../screens/trackServiceStatus/TrackServiceScreen.tsx';
import {TabNavigator} from '../navigation/TabNavigator.tsx';
import {Colors} from '../utils/Colors.ts';
import {FONT_FAMILY} from '../../App.tsx';

const Stack = createNativeStackNavigator<RootStackParamList>();
export const RootNavigator: React.FC = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        // initialRouteName="TabNavigator"
        screenOptions={{
          headerShown: false,
          // headerStyle: {
          //   backgroundColor: Colors.PrimaryBlue,
          // },

          // headerShadowVisible: false,
          // headerTintColor: '#fff',
          // headerTitleStyle: {
          //   fontWeight: 'bold',
          // },
          // statusBarColor: Colors.PrimaryBlue,
        }}>
        <Stack.Screen
          name="Tab"
          component={TabNavigator}
          options={{
            title: 'tab',
          }}
        />
        <Stack.Screen
          name="Login"
          component={LoginScreen}
          options={{
            title: 'Login',
          }}
        />
        <Stack.Screen
          name="Sample"
          component={SampleScreen}
          options={{title: 'Sample'}}
        />
        <Stack.Screen
          name="BookingDetails"
          component={BookingDetailsScreen}
          options={{
            title: 'BookingDetails',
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
      </Stack.Navigator>
    </NavigationContainer>
  );
};
