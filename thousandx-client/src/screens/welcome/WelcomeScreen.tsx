import React from 'react';
import {Image, StatusBar, Dimensions, Text, StyleSheet} from 'react-native';
import {Colors} from '../../utils/Colors';
import {useTranslation} from 'react-i18next';
import {useNav} from '../../navigation/RootNavigation';
import {
  Button,
  ScrollView,
  TouchableOpacity,
  View,
} from '../../components/rneui';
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
          marginHorizontal: RPW(10),
        }}>
        {/* Image */}
        <View className="items-center">
          <Image
            source={require('../../assets/app-images/mobile_search.png')}
            style={styles.imageStyle}
          />
        </View>

        {/* Call button component */}
        <View className="-mt-20">
          <View className="my-2">
            <Button
              loading={false}
              title={t('Explore Now')}
              buttonStyle={{
                backgroundColor: Colors.SecondaryBlue,
              }}
              onPress={() => {
                navigation.navigate('Explore', {
                  mainCategory: 'All',
                  subCategory: 'All',
                });
              }}
            />
          </View>
          <View className="my-2">
            <Button
              loading={false}
              title={t('Sign Up')}
              buttonStyle={{
                backgroundColor: Colors.SecondaryBlue,
              }}
              onPress={() => {
                navigation.navigate('SignUp');
              }}
            />
          </View>
        </View>

        <View className="flex-row mx-1 my-5 justify-between">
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
          className="relative mx-auto flex-row items-center"
          style={{marginTop: RPH(8)}}>
          <Text className="text-base font-normal text-secondaryBlack">
            {t('Already have an account?')}
          </Text>
          <TouchableOpacity
            onPress={() => {
              navigation.navigate('SignIn');
            }}>
            <Text className="text-base font-semibold text-secondaryBlue">
              {'   '}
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
    width: RPW(70),
    resizeMode: 'contain',
  },
});
