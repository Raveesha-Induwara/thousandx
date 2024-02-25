import React from 'react';
import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import {useTranslation} from 'react-i18next';
import Header from '../../components/Header/HeaderNav';
import {useNavigation} from '@react-navigation/native';

const LanguageSelectionScreen = () => {
  const navigation = useNavigation();
  const {t, i18n} = useTranslation();

  const changeLanguage = (language: string | undefined) => {
    i18n.changeLanguage(language);
  };

  return (
    <>
      <Header
        title={'Language'}
        onPress={() => {
          // Navigating to EditProfileScreen
          navigation.goBack();
        }}
      />
      <View style={styles.container}>
        <TouchableOpacity
          onPress={() => changeLanguage('en')}
          style={styles.card}>
          <Text>{t('English')}</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => changeLanguage('si')}
          style={styles.card}>
          <Text>{t('Sinhala')}</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => changeLanguage('ta')}
          style={styles.card}>
          <Text>{t('Tamil')}</Text>
        </TouchableOpacity>
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  card: {
    padding: 20,
    marginVertical: 10,
    borderWidth: 1,
    borderColor: 'gray',
    borderRadius: 10,
  },
});

export default LanguageSelectionScreen;
