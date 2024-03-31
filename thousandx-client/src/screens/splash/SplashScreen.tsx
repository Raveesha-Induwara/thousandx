import {Screen, useNav} from '../../navigation/RootNavigation';
import {ScrollView, Text, View} from 'react-native';
import React, {useEffect} from 'react';
//import {useTranslation} from 'react-i18next';
import {KeyboardAvoidingView} from '../../components/rneui.tsx';
import {useUser} from '@sezenta/react-native-connection';

export const SplashScreen: Screen<'Splash'> = () => {
  const navigation = useNav();
  //const {t} = useTranslation();
  const user = useUser();
  useEffect(() => {
    if (user) {
      navigation.navigate('Splash');
    } else {
      navigation.navigate('OnBoarding');
    }
  }, [navigation, user]);

  return (
    <KeyboardAvoidingView>
      <ScrollView
        keyboardShouldPersistTaps={'handled'}
        className="bg-white h-screen">
        <View className="p-8 pb-0 pt-0 flex flex-col items-center bg-white h-full">
          <Text>Splash Screen</Text>
          <Text>Add loading animation...</Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};
