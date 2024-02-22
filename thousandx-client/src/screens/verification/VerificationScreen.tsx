import React from 'react';
import {
  View,
  Text,
  TextInput,
  Dimensions,
  SafeAreaView,
  StatusBar,
  StyleSheet,
} from 'react-native';
import {ScrollView, TouchableOpacity} from '../../components/rneui';
import {Colors} from '../../utils/Colors';
import {useTranslation} from 'react-i18next';
import {useNav} from '../../navigation/RootNavigation';
import {PrimaryButton} from '../../components/PrimaryButton';
import FontAwesome6 from 'react-native-vector-icons/FontAwesome6';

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

export const VerificationScreen: React.FC = () => {
  const navigation = useNav();
  const {t} = useTranslation();

  // Navigate to the Next screen according to previous state
  const goToNextScreen = () => {
    const routes = navigation.getState()?.routes; // Get the previous route name
    const prevRoute = routes[routes.length - 2]; // -2 because -1 is the current route
    if (prevRoute.name === 'SignUp') {
      navigation.navigate('SelectArea');
    } else {
      navigation.navigate('Tab');
    }
  };

  // Navigate to the Welcome screen
  const goToBackScreen = () => {
    navigation.goBack();
  };

  const handleInputChange = (text: string, index: number) => {
    // You can add validation or other logic here if needed
    console.log(`Digit ${index + 1}: ${text}`);
  };

  return (
    <SafeAreaView className="flex-1">
      <StatusBar backgroundColor={Colors.PrimaryWhite} />
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Main container */}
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

          <View className="my-10">
            <Text className="text-2xl font-extrabold text-primaryBlack">
              Verification
            </Text>
            <Text className="mt-3 text-base font-bold text-SecondaryGrey">
              Please enter OTP that we send to the mobile number
            </Text>
          </View>

          <View className="mb-7 flex-row justify-around">
            {[...Array(4)].map((_, index) => (
              <TextInput
                className="text-3xl font-semibold text-primaryBlack text-center"
                key={index}
                style={styles.input}
                keyboardType="numeric"
                maxLength={1}
                onChangeText={text => handleInputChange(text, index)}
              />
            ))}
          </View>

          <View className="flex-row">
            <Text className="text-xl font-bold text-primaryBlack">
              Didn't you get sms?
            </Text>
            <TouchableOpacity>
              <Text className="text-xl font-bold text-primaryYellow">
                {'   '}
                Resend Code
              </Text>
            </TouchableOpacity>
          </View>

          <View className="my-10">
            <PrimaryButton text="Verify" action={goToNextScreen} flag={true} />
          </View>

          <TouchableOpacity className="-mt-3 flex-row justify-end">
            <Text className="text-xl font-bold text-primaryYellow">
              Reset my Account
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  input: {
    width: RPW(13),
    height: RPW(13),
    borderColor: Colors.SecondaryGrey,
    borderWidth: 2,
    borderRadius: 8,
  },
});
