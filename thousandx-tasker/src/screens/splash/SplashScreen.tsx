import {Screen, useNav} from '../../navigation/RootNavigation';
import {ScrollView, View} from 'react-native';
import {Text} from '../../components/rneui';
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
      navigation.navigate('Tab');
    } else {
      navigation.navigate('OnBoarding');
    }
  }, [navigation, user]);

  return (
    <KeyboardAvoidingView>
      <ScrollView
        keyboardShouldPersistTaps={'handled'}
        className="h-screen bg-white">
        <View className="flex flex-col items-center h-full p-8 pt-0 pb-0 bg-white">
          <Text>Splash Screen</Text>
          <Text>Add loading animation...</Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};
