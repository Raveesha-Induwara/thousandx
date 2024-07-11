import {View} from 'react-native';
import React, {useEffect} from 'react';
import LottieView from 'lottie-react-native';
import {Screen, useNav} from '../../navigation/RootNavigation';
import {Text} from '../../components/rneui';
import {useTranslation} from 'react-i18next';
import {set} from 'firebase/database';

export const TaskCompletedScreen: Screen<'TaskCompleted'> = () => {
  const {t} = useTranslation();
  const navigation = useNav();

  useEffect(() => {
    setTimeout(() => {
      navigation.navigate('Tab');
    }, 3000);
  }, []);
  return (
    <View className="items-center justify-center flex-1 bg-primaryWhite">
      <LottieView
        source={require('../../assets/animations/taskCompleted.json')}
        autoPlay
        //loop={false}
        style={{width: '80%', height: '30%'}}
        speed={0.7}
      />
      <View className="mx-10">
        <Text className="text-lg font-semibold text-center">
          {t('Congratulations!')}
        </Text>
        <Text className="mt-2 text-sm text-center">
          {t('You have successfully completed a new task.')}
        </Text>
      </View>
    </View>
  );
};

export default TaskCompletedScreen;
