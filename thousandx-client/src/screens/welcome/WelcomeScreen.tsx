import React from 'react';
import {
  View,
  Image,
  SafeAreaView,
  StatusBar,
  Dimensions,
  Text,
  StyleSheet,
} from 'react-native';
import {Colors} from '../../utils/Colors';
import {PrimaryButton} from '../../components/Button';
import {useTranslation} from 'react-i18next';
import {useNav} from '../../navigation/RootNavigation';
import {TouchableOpacity} from '../../components/rneui';

// Get screen dimension
const screenWidth = Dimensions.get('window').width;
const screenHeight = Dimensions.get('window').height;

// RPW is a function to set responsive width
const RPW = (percentage: number) => {
  return (percentage / 100) * screenWidth;
};
const RPH = (percentage: number) => {
  return (percentage / 100) * screenHeight;
};

export const WelcomeScreen: React.FC = () => {
  const navigation = useNav();
  const {t} = useTranslation();

  // Navigate to the login screen
  const goToLoginScreen = () => {
    navigation.navigate('SignIn');
  };
  // Navigate to the sign up screen
  const goToSignUpScreen = () => {
    navigation.navigate('SignUp');
  };
  // Navigate to the explore screen
  const goToSelectAreaScreen = () => {
    navigation.navigate('SelectArea');
  };

  return (
    <SafeAreaView className="flex-1">
      <StatusBar backgroundColor={Colors.PrimaryWhite} />
      {/* Main container */}
      <View style={{marginHorizontal: RPW(10), marginVertical: RPH(10)}}>
        {/* Image */}
        <View className="my-5 items-center">
          <Image
            source={require('../../assets/app-images/signup.png')}
            width={RPW(30)}
            height={RPH(30)}
          />
        </View>

        {/* Call button component */}
        <View>
          <PrimaryButton
            text="Explore More"
            action={goToSelectAreaScreen}
            primaryButton={false}
          />
          <View className="-mt-10">
            <PrimaryButton
              text="Sign Up"
              action={goToSignUpScreen}
              primaryButton={true}
            />
          </View>
        </View>

        <View className="flex-row mx-1 justify-between">
          <TouchableOpacity>
            <Text className="text-xl font-medium text-primaryBlack">
              Sinhala
            </Text>
          </TouchableOpacity>
          <TouchableOpacity>
            <Text className="text-xl font-medium text-primaryBlack">
              English
            </Text>
          </TouchableOpacity>
        </View>

        <View className="flex-row items-center" style={styles.bottomText}>
          <Text className="text-lg font-semibold text-primaryBlack">
            Already have an account?
          </Text>
          <TouchableOpacity onPress={goToLoginScreen}>
            <Text className="text-xl font-bold text-primaryYellow">
              {'   '}
              Login
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  bottomText: {
    position: 'absolute',
    marginTop: RPH(80),
    marginHorizontal: RPW(8),
  },
});
