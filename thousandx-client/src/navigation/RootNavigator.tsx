// RootNavigator.js
import {NavigationContainer} from '@react-navigation/native';
import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {RootStackParamList} from './RootNavigation';
import EditProfile from '../screens/MyProfile/EditProfile.tsx'; // Import the Edit Profile Screen
import Profile from '../screens/MyProfile/Profile.tsx'; // Import the My Profile Screen
import BottomNav from '../components/BottomNavigator/BottomNav.tsx';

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

        {/* Add more screens if needed */}
      </Stack.Navigator>
    </NavigationContainer>
  );
};
