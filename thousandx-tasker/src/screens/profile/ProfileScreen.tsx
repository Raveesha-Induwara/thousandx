import {View} from 'react-native';
import React from 'react';
import {Text, TouchableOpacity} from '../../components/rneui';
import { Screen, useNav } from '../../navigation/RootNavigation';

export const ProfileScreen: Screen<'Profile'> = ({route}) => {
  const navigation = useNav();
  const {role} = route.params;

  return (
    <View>
      <Text>ProfileScreen</Text>
      <TouchableOpacity
      onPress={() => {
        
          if (role == 'individual') {
            navigation.navigate('IndividualServiceDetails');
          } else {
            navigation.navigate('BusinessServiceDetails');
          }
        
      }}
      >
        <Text>ServiceDetails</Text>
      </TouchableOpacity>
    </View>
  );
};
