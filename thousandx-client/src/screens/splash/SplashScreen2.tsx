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
import {SecondaryButton} from '../../components/SecondaryButton';
import {Colors} from '../../utils/Colors';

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

const image = require('../../assets/app-images/splash_screen2.png');

export const SplashScreen2 = () => {
  const navigation = useNav();
  const {t} = useTranslation();

  // btnNext and btnSkip are arrow functions to navigate between screens.
  const btnNext = () => {
    navigation.navigate('SplashScreen3');
  };

  const btnSkip = () => {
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
              View Artisans profiles to see{'\n'}
              their works with ease
            </Text>
            {/* Paragraph */}
            <Text className="my-5 text-xl font-bold text-SecondaryGrey text-center">
              Are you a customer that loves{'\n'}
              to see the works of service{'\n'}
              providers for trust reason{'\n'}
              we have you covered...
            </Text>
          </View>

          {/* Dot indicator */}
          <View className="flex-row justify-center" style={styles.dotView}>
            <View className="w-3 h-3 mx-2 bg-SecondaryGrey rounded-xl" />
            <View className="w-3 h-3 mx-2 bg-primaryBlue rounded-xl" />
            <View className="w-3 h-3 mx-2 bg-SecondaryGrey rounded-xl" />
          </View>

          {/* Button Container */}
          <View
            className="flex-row justify-between z-10"
            style={styles.ButtonContainer}>
            {/* Call the custom secondary button component */}
            <SecondaryButton
              text="Skip"
              action={btnSkip}
              bgColor={Colors.PrimaryYellow}
            />
            {/* Call the custom secondary button component */}
            <SecondaryButton
              text="Next"
              action={btnNext}
              bgColor={Colors.PrimaryBlue}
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
