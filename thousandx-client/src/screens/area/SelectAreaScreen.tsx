import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  StatusBar,
  SafeAreaView,
  StyleSheet,
} from 'react-native';
import React from 'react';
import {Colors} from '../../utils/Colors';
import FontAwesome6 from 'react-native-vector-icons/FontAwesome6';
import {useNav} from '../../navigation/RootNavigation';
import {useTranslation} from 'react-i18next';
import {PrimaryButton} from '../../components/Button';
import {DropdownComponent} from '../../components/DropDown';
import {DistrictData, TownData} from '../../data/locationData';

// Get screen dimension
const screenWidth = Dimensions.get('window').width;
const screenHeight = Dimensions.get('window').height;

// RPW and RPH are functions to set responsive width and height
const RPW = (percentage: number) => {
  return (percentage / 100) * screenWidth;
};
const RPH = (percentage: number) => {
  return (percentage / 100) * screenHeight;
};

export const SelectAreaScreen = () => {
  const navigation = useNav();
  const {t} = useTranslation();

  // Navigate to the OTP screen
  const goToHomeScreen = () => {
    navigation.navigate('Tab');
  };
  // Navigate to the Welcome screen
  const goToBackScreen = () => {
    navigation.goBack();
  };

  return (
    <SafeAreaView className="flex-1">
      <StatusBar backgroundColor={Colors.PrimaryWhite} />
      <ScrollView
        showsVerticalScrollIndicator={false}
        style={{backgroundColor: Colors.PrimaryWhite}}>
        <View style={{marginHorizontal: RPW(8), marginVertical: RPH(10)}}>
          <View>
            <TouchableOpacity onPress={goToBackScreen}>
              <FontAwesome6
                name="angle-left"
                size={35}
                color={Colors.PrimaryBlack}
              />
            </TouchableOpacity>
          </View>

          <View className="my-8 items-center">
            <Text className="text-xl font-extrabold text-primaryBlack">
              Select your area
            </Text>
          </View>

          <View className="items-center">
            <Image
              source={require('../../assets/app-images/3_location.png')}
              style={styles.Image}
            />
          </View>

          {/* Call drop down component */}
          <View className="flex-grow my-3">
            {/* Drop down field for select district */}
            <View className="my-3">
              <Text className="mb-2 text-lg font-semibold text-primaryBlack">
                Enter your district
              </Text>
              <DropdownComponent
                height={250}
                placeHolderText="Select district"
                dataSet={DistrictData}
              />
            </View>

            {/* Drop down field for select town */}
            <View className="my-3">
              <Text className="mb-2 text-lg font-semibold text-primaryBlack">
                Enter your home town
              </Text>
              <DropdownComponent
                height={250}
                placeHolderText="Select home town"
                dataSet={TownData}
              />
            </View>
          </View>

          {/* Call button component */}
          <View>
            <PrimaryButton
              text="Continue"
              action={goToHomeScreen}
              primaryButton={true}
            />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  Image: {
    width: RPW(70),
    resizeMode: 'contain',
  },
});
