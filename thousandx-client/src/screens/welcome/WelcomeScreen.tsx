import React from 'react';
import {
  View,
  Image,
  SafeAreaView,
  StatusBar,
  Dimensions,
  Text,
  StyleSheet,
} from 'react-native';
import {Colors} from '../../utils/Colors';
import {PrimaryButton} from '../../components/PrimaryButton';
import {useTranslation} from 'react-i18next';
import {useNav} from '../../navigation/RootNavigation';
import {TouchableOpacity} from '../../components/rneui';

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
          <PrimaryButton
            text="Explore Now"
            action={() => {
              navigation.navigate('Explore', {
                mainCategory: 'All',
                subCategory: 'All',
              });
            }}
            flag={false}
          />
          <PrimaryButton
            text="Sign Up"
            action={() => {
              navigation.navigate('SignUp');
            }}
            flag={true}
          />
        </View>

        <View className="flex-row mx-1 my-5 justify-between">
          <TouchableOpacity>
            <Text className="text-xl font-semibold text-secondaryBlack">
              Sinhala
            </Text>
          </TouchableOpacity>
          <TouchableOpacity>
            <Text className="text-xl font-semibold text-secondaryBlack">
              English
            </Text>
          </TouchableOpacity>
        </View>

        <View className="flex-row items-center" style={styles.bottomText}>
          <Text className="text-lg font-bold text-secondaryBlack">
            Already have an account?
          </Text>
          <TouchableOpacity
            onPress={() => {
              navigation.navigate('SignIn');
            }}>
            <Text className="text-xl font-bold text-secondaryBlue">
              {'   '}
              Login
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
    position: 'absolute',
    marginTop: RPH(90),
    marginHorizontal: RPW(8),
  },
});
