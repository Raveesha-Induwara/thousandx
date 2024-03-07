// RootNavigator.js
import {NavigationContainer} from '@react-navigation/native';
import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {RootStackParamList} from './RootNavigation';
import EditProfile from '../screens/MyProfile/EditProfile.tsx'; // Import the Edit Profile Screen
import Profile from '../screens/MyProfile/Profile.tsx'; // Import the My Profile Screen
import {TabNavigator} from './TabNavigator.tsx';
import AddressManage from '../screens/MyProfile/AddressManage.tsx';
import LanguageSelectionScreen from '../screens/MyProfile/LanguageSelectionScreen.tsx';

const Stack = createNativeStackNavigator<RootStackParamList>();

export const RootNavigator: React.FC = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{headerShown: false}}>
        <Stack.Screen name="TabNavigator" component={TabNavigator} />
        <Stack.Screen name="profile" component={Profile} />
        {/*Screen Added */}
        <Stack.Screen name="EditProfileScreen" component={EditProfile} />
        <Stack.Screen name="ManageScreen" component={AddressManage} />
        <Stack.Screen
          name="LanguageSelectionScreen"
          component={LanguageSelectionScreen}
        />

        {/* Add more screens if needed */}
      </Stack.Navigator>
    </NavigationContainer>
  );
};
