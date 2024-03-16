// LanguageSelectionScreen.js
import React from 'react';
import {View, Text, TouchableOpacity, StatusBar} from 'react-native';
import {useTranslation} from 'react-i18next';
import Header from '../../components/header/HeaderNav';
import {useNavigation} from '@react-navigation/native';
import i18next from 'i18next';
import {Colors} from '../../utils/Colors';

const LanguageSelectionScreen = () => {
  const {t} = useTranslation();
  const navigation = useNavigation();

  const changeLanguage = (language: string) => {
    i18next.changeLanguage(language);
  };

  return (
    <>
      <StatusBar
        backgroundColor={Colors.PrimaryWhite}
        barStyle={'dark-content'}
      />
      <Header
        title={t('Language')}
        onPress={() => {
          navigation.goBack();
        }}
      />
      <View className="flex-1 justify-center items-center bg-white">
        <TouchableOpacity
          onPress={() => changeLanguage('en')}
          className="bg-secondaryBlue w-4/5 p-5 rounded-xl my-3">
          <Text className="text-white text-center">{t('English')}</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => changeLanguage('si')}
          className="bg-secondaryBlue w-4/5 p-5 rounded-xl my-3">
          <Text className="text-white text-center">{t('Sinhala')}</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => changeLanguage('ta')}
          className="bg-secondaryBlue w-4/5 p-5 rounded-xl my-3">
          <Text className="text-white text-center">{t('Tamil')}</Text>
        </TouchableOpacity>
      </View>
    </>
  );
};

export default LanguageSelectionScreen;
