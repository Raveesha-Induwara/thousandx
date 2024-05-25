import React from 'react';
import {
  Image,
  StatusBar,
  Dimensions,
  StyleSheet,
  View,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import {Colors} from '../../utils/Colors';
import {useTranslation} from 'react-i18next';
import {useNav} from '../../navigation/RootNavigation';
import {Text, Button} from '../../components/rneui';
import i18next from 'i18next';

// Get screen dimension
const screenWidth = Dimensions.get('window').width;
const screenHeight = Dimensions.get('window').height;

// RPW is a function to set responsive width
const RPW = (percentage: number) => {
  return (percentage / 100) * screenWidth;
};
const RPH = (percentage: number) => {
  return (percentage / 100) * screenHeight;
};

export const WelcomeScreen: React.FC = () => {
  const navigation = useNav();
  const {t} = useTranslation();

  const changeLanguage = (language: string) => {
    i18next.changeLanguage(language);
  };

  return (
    <ScrollView
      className="flex-1"
      style={{
        backgroundColor: Colors.PrimaryWhite,
      }}>
      <StatusBar backgroundColor={Colors.PrimaryWhite} />
      {/* Main container */}
      <View
        style={{
          marginHorizontal: RPW(6),
        }}>
        {/* Image */}
        <View className="mt-5 items-center">
          <Image
            source={require('../../assets/app-images/mobile_search.png')}
            style={styles.imageStyle}
          />
        </View>

        {/* Call button component */}
        <View>
          <View className="my-2">
            <Button
              loading={false}
              title={t('Explore Now')}
              secondary
              onPress={() => {
                navigation.navigate('Explore', {
                  searchText: 'All',
                });
              }}
            />
          </View>
          <View className="my-2">
            <Button
              loading={false}
              title={t('Sign Up')}
              secondary
              onPress={() => {
                navigation.navigate('SignUp');
              }}
            />
          </View>
        </View>

        <View className="flex-row mx-1 mt-5 justify-between">
          <TouchableOpacity onPress={() => changeLanguage('si')}>
            <Text className="text-lg font-normal text-secondaryBlack">
              {t('Sinhala')}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => changeLanguage('en')}>
            <Text className="text-lg font-normal text-secondaryBlack">
              {t('English')}
            </Text>
          </TouchableOpacity>
        </View>

        <View
          className="mb-5 basis-1 flex-row flex-wrap justify-center"
          style={{marginTop: RPH(8)}}>
          <Text className="text-lg font-normal text-secondaryBlack">
            {t('Already have an account?')}
          </Text>
          <TouchableOpacity
            onPress={() => {
              navigation.navigate('SignIn');
            }}>
            <Text className="text-lg font-semibold text-secondaryBlue">
              {'  '}
              {t('Login')}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  imageStyle: {
    height: RPH(50),
    resizeMode: 'contain',
    overflow: 'hidden',
  },
});
