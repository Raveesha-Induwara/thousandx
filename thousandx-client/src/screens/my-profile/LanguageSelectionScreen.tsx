import React from 'react';
import {View, TouchableOpacity, StatusBar, Dimensions} from 'react-native';
import {Text} from '../../components/rneui';
import {useTranslation} from 'react-i18next';
import i18next from 'i18next';
import {Colors} from '../../utils/Colors';

// Get screen dimension
const screenWidth = Dimensions.get('window').height;

// RPW and RPH are functions to set responsive width and height
const RPH = (percentage: number) => {
  return (percentage / 100) * screenWidth;
};

const LanguageSelectionScreen = () => {
  const {t} = useTranslation(); // Hook for translation

  // Function to change language
  const changeLanguage = (language: string) => {
    i18next.changeLanguage(language); // Change the language using i18next
  };

  return (
    <View className="flex-1 bg-primaryWhite">
      <StatusBar
        barStyle={'dark-content'}
        backgroundColor={Colors.PrimaryWhite}
      />

      {/* Language selection button */}
      <View className="items-center bg-white" style={{marginTop: RPH(20)}}>
        {/* English language button */}
        <TouchableOpacity
          onPress={() => changeLanguage('en')}
          className="w-4/5 p-5 my-3 bg-secondaryBlue rounded-xl">
          <Text className="text-center text-white">{t('English')}</Text>
        </TouchableOpacity>
        {/* Sinhala language button */}
        <TouchableOpacity
          onPress={() => changeLanguage('si')}
          className="w-4/5 p-5 my-3 bg-secondaryBlue rounded-xl">
          <Text className="text-center text-white">{t('Sinhala')}</Text>
        </TouchableOpacity>
        {/* Tamil language button */}
        <TouchableOpacity
          onPress={() => changeLanguage('ta')}
          className="w-4/5 p-5 my-3 bg-secondaryBlue rounded-xl">
          <Text className="text-center text-white">{t('Tamil')}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default LanguageSelectionScreen;
