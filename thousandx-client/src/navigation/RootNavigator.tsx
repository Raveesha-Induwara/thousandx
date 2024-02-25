// RootNavigator.js
import {NavigationContainer} from '@react-navigation/native';
import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {RootStackParamList} from './RootNavigation';
import EditProfile from '../screens/MyProfile/EditProfile.tsx'; // Import the Edit Profile Screen
import Profile from '../screens/MyProfile/Profile.tsx'; // Import the My Profile Screen
import BottomNav from './BottomNav.tsx';
import AddressManage from '../screens/MyProfile/AddressManage.tsx';
import HomeScreen from '../screens/BottomNavigation/HomeScreen.tsx';
import LanguageSelectionScreen from '../screens/MyProfile/LanguageSelectionScreen.tsx';

const Stack = createNativeStackNavigator<RootStackParamList>();

export const RootNavigator: React.FC = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{headerShown: false}}>
        <Stack.Screen
          name="BottomNav"
          component={BottomNav}
          headerShown="false"
        />
        <Stack.Screen name="profile" component={Profile} headerShown="false" />
        {/*Screen Added */}
        <Stack.Screen
          name="EditProfileScreeen"
          component={EditProfile}
          headerShown="false"
        />
        <Stack.Screen
          name="ManageScreen"
          component={AddressManage}
          headerShown="false"
        />
        <Stack.Screen
          name="LanguageSelectionScreen"
          component={LanguageSelectionScreen}
          headerShown="false"
        />

        {/* Add more screens if needed */}
      </Stack.Navigator>
    </NavigationContainer>
  );
};
