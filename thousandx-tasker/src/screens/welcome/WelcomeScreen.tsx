import React from 'react';
import {Image, StatusBar, Dimensions, StyleSheet} from 'react-native';
import {Colors} from '../../utils/Colors';
import {useTranslation} from 'react-i18next';
import {useNav} from '../../navigation/RootNavigation';
import {
  Text,
  Button,
  ScrollView,
  TouchableOpacity,
  View,
} from '../../components/rneui';
import i18next from 'i18next';
import {SafeAreaView} from 'react-native-safe-area-context';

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
    <SafeAreaView className="flex-1 bg-primaryWhite">
      <StatusBar backgroundColor={Colors.PrimaryWhite} />
      {/* Main container */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        style={{
          marginHorizontal: RPW(8),
          marginTop: RPH(10),
        }}>
        <View>
          {/* Image */}
          <View className="items-center ">
            <Image
              source={require('../../assets/app-images/1000x.png')}
              style={styles.imageStyle}
            />
          </View>
          <View className="">
            <Text className="text-base text-center text-primaryBlack">
              {t('Welcome to Smart Service World')}
            </Text>
          </View>

          {/* Call button component */}
          <View className="mt-5">
            <View className="my-5">
              <Button
                loading={false}
                title={t('Sign Up')}
                onPress={() => {
                  navigation.navigate('SignUpRole');
                }}
                secondary
              />
            </View>

            <Button
              loading={false}
              title={t('Login')}
              onPress={() => {
                navigation.navigate('SignIn');
              }}
              secondary
            />
          </View>

          <View className="flex-row justify-between mx-1 my-5">
            <TouchableOpacity onPress={() => changeLanguage('si')}>
              <Text className="ml-2 text-lg font-normal text-secondaryBlack">
                {t('Sinhala')}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => changeLanguage('en')}>
              <Text className="mr-2 text-lg font-normal text-secondaryBlack">
                {t('English')}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  imageStyle: {
    height: RPH(50),
    width: RPW(70),
    //marginTop: RPW(10),
    resizeMode: 'contain',
  },
});
