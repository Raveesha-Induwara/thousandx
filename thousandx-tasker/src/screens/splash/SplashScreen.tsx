import {Screen, useNav} from '../../navigation/RootNavigation';
import {Dimensions, ScrollView, View} from 'react-native';
import {Text} from '../../components/rneui';
import React, {useEffect} from 'react';
//import {useTranslation} from 'react-i18next';
import {KeyboardAvoidingView} from '../../components/rneui.tsx';
import {useUser} from '@sezenta/react-native-connection';
import LottieView from 'lottie-react-native';

export const SplashScreen: Screen<'Splash'> = () => {
  const navigation = useNav();
  //const {t} = useTranslation();
  const user = useUser();
  useEffect(() => {
    if (user) {
      navigation.navigate('Tab');
    } else {
      navigation.navigate('OnBoarding');
    }
  }, [navigation, user]);
  // Get screen dimension
  const screenWidth = Dimensions.get('window').width;
  const screenHeight = Dimensions.get('window').height;

  // RPH and RPW are functions to set responsive width and height
  const RPW = (percentage: number) => {
    return (percentage / 100) * screenWidth;
  };

  const RPH = (percentage: number) => {
    return (percentage / 100) * screenHeight;
  };

  return (
    <KeyboardAvoidingView>
      <ScrollView
        keyboardShouldPersistTaps={'handled'}
        className="flex bg-white">
        <View className="flex items-center justify-center h-screen ">
          <LottieView
            source={require('../../assets/animations/loading2.json')}
            autoPlay
            loop
            style={{width: RPW(60), height: RPH(60)}}
          />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};
