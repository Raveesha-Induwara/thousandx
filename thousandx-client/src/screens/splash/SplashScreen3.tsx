import {
  View,
  Text,
  StatusBar,
  ImageBackground,
  Dimensions,
  StyleSheet,
} from 'react-native';
import React from 'react';
import {SafeAreaView} from 'react-native-safe-area-context';
import {useTranslation} from 'react-i18next';
import {useNav} from '../../navigation/RootNavigation';
import {PrimaryButton} from '../../components/PrimaryButton';

// Get screen dimension
const screenHeight = Dimensions.get('window').height;
const screenWidth = Dimensions.get('window').width;

// RPH ans RPW are functions to set responsive width and height
const RPH = (percentage: number) => {
  return (percentage / 100) * screenHeight;
};
const RPW = (percentage: number) => {
  return (percentage / 100) * screenWidth;
};

const image = require('../../assets/app-images/splash_screen1.png');

export const SplashScreen3 = () => {
  const navigation = useNav();
  const {t} = useTranslation();

  // btnGetStarted is arrow a function to navigate between screens.
  const btnGetStarted = () => {
    navigation.navigate('Welcome');
  };

  return (
    <SafeAreaView className="flex-1">
      <StatusBar barStyle={'dark-content'} />
      <ImageBackground source={image} resizeMode="cover" className="flex-1">
        <View className="bg-transparent" style={{paddingHorizontal: RPW(6)}}>
          {/* Text Container */}
          <View className="items-center" style={{marginTop: RPH(20)}}>
            {/* Heading */}
            <Text className="text-2xl font-bold text-primaryBlack text-center">
              Discover top-tier service{'\n'}
              providers in your area without{'\n'}
              lifting a finger
            </Text>
            {/* Paragraph */}
            <Text className="my-5 text-xl font-bold text-SecondaryGrey text-center">
              From the comfort of your home, find{'\n'}
              and book high-quality services{'\n'}
              tailored to your needs.
            </Text>
          </View>

          {/* Dot indicator */}
          <View className="flex-row justify-center" style={styles.dotView}>
            <View className="w-3 h-3 mx-2 bg-SecondaryGrey rounded-xl" />
            <View className="w-3 h-3 mx-2 bg-SecondaryGrey rounded-xl" />
            <View className="w-3 h-3 mx-2 bg-primaryBlue rounded-xl" />
          </View>

          {/* Button Container*/}
          <View style={styles.ButtonContainer}>
            {/* Call the custom primary button component */}
            <PrimaryButton
              text="Get Started"
              action={btnGetStarted}
              flag={true}
            />
          </View>
          <View />
        </View>
      </ImageBackground>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  ButtonContainer: {
    position: 'absolute',
    width: RPW(100),
    paddingHorizontal: RPW(6),
    marginTop: RPH(80),
  },
  dotView: {
    position: 'absolute',
    width: RPW(100),
    marginTop: RPH(75),
  },
});
