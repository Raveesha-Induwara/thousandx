import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StatusBar,
  Dimensions,
} from 'react-native';
import {useTranslation} from 'react-i18next';
import i18next from 'i18next';
import {Header} from '../../components/HeaderNav';
import {Colors} from '../../utils/Colors';

// Get screen dimension
const screenWidth = Dimensions.get('window').height;

// RPW and RPH are functions to set responsive width and height
const RPH = (percentage: number) => {
  return (percentage / 100) * screenWidth;
};

const LanguageSelectionScreen = () => {
  const {t} = useTranslation();

  const changeLanguage = (language: string) => {
    i18next.changeLanguage(language);
  };

  return (
    <View className="flex-1 bg-primaryWhite">
      <StatusBar
        barStyle={'dark-content'}
        backgroundColor={Colors.PrimaryWhite}
      />

      {/* Call the Header component */}
      <View className="mt-5">
        <Header title={t('Language')} />
      </View>

      {/* Language selection button */}
      <View className="items-center bg-white" style={{marginTop: RPH(20)}}>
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
    </View>
  );
};

export default LanguageSelectionScreen;
