import {Image, StatusBar, StyleSheet, Text, View} from 'react-native';
import React from 'react';
import HeaderMyProfile from '../../components/Header/HeaderMyProfile';
import {useNavigation, useRoute} from '@react-navigation/native';
import {name} from 'events';
import {email} from 'events';

const Profile = () => {
  const navigation = useNavigation();
  const route = useRoute();
  return (
    <>
      <View>
        <StatusBar barStyle="light-content" backgroundColor="#001899" />
        <HeaderMyProfile
          title={route.params?.headerTitle || 'My Profile'}
          onPress={() => {
            // Navigating to previous screen add this
            navigation.navigate('default');
          }}
        />
      </View>
      <View className="flex-0.3 bg-primaryBlue">
        <View className="items-center mb-3 pt-5">
          <Image
            source={require('../MyProfile/Profile-pic.jpg')} // Replace with your profile image source
            className="w-32 h-32 rounded-full"
          />
        </View>

        <View className="items-center">
          {/* Name */}
          <Text className="text-base font-bold mb-2 text-white">{name}</Text>

          {/* Email */}
          <Text style={styles.email}>{email}</Text>
        </View>
      </View>
    </>
  );
};

export default Profile;

const styles = StyleSheet.create({
  name: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  email: {
    fontSize: 16,
    color: '#555',
  },
});
