import React from 'react';
import {
  Image,
  SafeAreaView,
  StatusBar,
  Dimensions,
  Text,
  StyleSheet,
} from 'react-native';
import {Colors} from '../../utils/Colors';
import {useTranslation} from 'react-i18next';
import {useNav} from '../../navigation/RootNavigation';
import {Button, TouchableOpacity, View} from '../../components/rneui';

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

  return (
    <SafeAreaView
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
          <TouchableOpacity>
            <Text className="text-xl font-semibold text-secondaryBlack">
              {t('Sinhala')}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity>
            <Text className="text-xl font-semibold text-secondaryBlack">
              {t('English')}
            </Text>
          </TouchableOpacity>
        </View>

        <View className="flex-row items-center" style={styles.bottomText}>
          <Text className="text-lg font-bold text-secondaryBlack">
            {t('Already have an account?')}
          </Text>
          <TouchableOpacity
            onPress={() => {
              navigation.navigate('SignIn');
            }}>
            <Text className="text-xl font-bold text-secondaryBlue">
              {'   '}
              {t('Login')}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  imageStyle: {
    width: RPW(70),
    resizeMode: 'contain',
  },
  bottomText: {
    position: 'relative',
    marginTop: RPH(10),
    marginHorizontal: RPW(8),
  },
});
