import React from 'react';
import {
  Dimensions,
  Image,
  KeyboardAvoidingView,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {Colors} from '../../utils/Colors';
import {ScrollView, TouchableOpacity} from '../../components/rneui';
import {PrimaryButton} from '../../components/PrimaryButton';
import {useNav} from '../../navigation/RootNavigation';
import {useTranslation} from 'react-i18next';
import FontAwesome6 from 'react-native-vector-icons/FontAwesome6';
import Form from '../../components/form';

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

export const SignInScreen = () => {
  const navigation = useNav();
  const {t} = useTranslation();
  const [form] = Form.useForm();

  // Navigate to the OTP screen
  const goToRequestOTPScreen = () => {
    navigation.navigate('Verification');
  };
  // Navigate to the Welcome screen
  const goToBackScreen = () => {
    navigation.navigate('Welcome');
  };

  return (
    <SafeAreaView className="flex-1">
      <StatusBar backgroundColor={Colors.PrimaryWhite} />
      <KeyboardAvoidingView>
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

            <View className="my-10 items-center">
              <Text className="text-3xl font-extrabold text-primaryBlack">
                Welcome back!
              </Text>
              <Text className="mt-3 text-lg font-bold text-SecondaryGrey">
                Login to your account
              </Text>
            </View>

            {/* Image */}
            <View className="my-5 items-center">
              <Image
                source={require('../../assets/app-images/signin.png')}
                style={styles.imageStyle}
              />
            </View>

            {/* Form */}
            <View className="mt-5">
              {/* Form */}
              <Form
                form={form}
                onFinish={value => {
                  console.log('Values', JSON.stringify(value));
                  goToRequestOTPScreen();
                }}>
                <Form.Items
                  schema={[
                    {
                      id: 'mobile',
                      type: 'phone',
                      name: 'Mobile number',
                      props: {
                        placeholder: 'Mobile number',
                        defaultCountry: 'LK',
                      },
                      options: {
                        rules: [
                          {
                            required: true,
                            message: 'Mobile number is required',
                          },
                          {
                            validator: 'phone',
                            message: 'Invalid phone number',
                          },
                        ],
                      },
                    },
                  ]}
                />
              </Form>
            </View>

            {/* Call button component */}
            <PrimaryButton
              text="Request OTP"
              action={form.submit}
              flag={true}
            />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  imageStyle: {
    width: RPW(70),
    height: RPH(25),
    resizeMode: 'contain',
  },
});
