import React from 'react';
import {View, Text, Dimensions, SafeAreaView, StatusBar} from 'react-native';
import {ScrollView, TouchableOpacity} from '../../components/rneui';
import {Colors} from '../../utils/Colors';
import {useTranslation} from 'react-i18next';
import {useNav} from '../../navigation/RootNavigation';
import {PrimaryButton} from '../../components/PrimaryButton';
import FontAwesome6 from 'react-native-vector-icons/FontAwesome6';
import Form from '../../components/form';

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
  const [form] = Form.useForm();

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
            <Text className="mt-3 text-lg font-bold text-SecondaryGrey">
              Please enter OTP that we send to the mobile number
            </Text>
          </View>

          {/* Form */}
          <View className="-mt-5 justify-around">
            <Form
              form={form}
              onFinish={value => {
                console.log('Values', JSON.stringify(value));
                goToNextScreen();
              }}>
              <Form.Items
                schema={[
                  {
                    id: 'verificationCode',
                    type: 'number',
                    options: {
                      rules: [
                        {
                          required: true,
                          message: 'Verification code is required',
                        },
                        {
                          len: 4,
                          message: 'Verification code is only 4 digit number',
                        },
                      ],
                    },
                  },
                ]}
              />
            </Form>
          </View>

          {/* Resend verification code */}
          <View className="-mt-1 flex-row">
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

          {/* Call the custom button component */}
          <View className="my-8">
            <PrimaryButton text="Verify" action={form.submit} flag={true} />
          </View>

          {/* Reset account */}
          <TouchableOpacity className="-mt-3 flex-row justify-end">
            <Text className="text-xl font-bold text-primaryYellow">
              Recover Account
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
