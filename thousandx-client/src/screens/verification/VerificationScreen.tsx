import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  Dimensions,
  SafeAreaView,
  StatusBar,
  Alert,
} from 'react-native';
import {ScrollView, TouchableOpacity} from '../../components/rneui';
import {Colors} from '../../utils/Colors';
import {useTranslation} from 'react-i18next';
import {Screen, useNav} from '../../navigation/RootNavigation';
import {PrimaryButton} from '../../components/PrimaryButton';
import FontAwesome6 from 'react-native-vector-icons/FontAwesome6';
import Form from '../../components/form';
import axios from 'axios';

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

export const VerificationScreen: Screen<'Verification'> = ({route}) => {
  const mobileNo = route.params.mobileNo;
  const navigation = useNav();
  const {t} = useTranslation();
  const [form] = Form.useForm();
  const [resendClicked, setResendClicked] = useState(false);
  const [verificationCode, setVerificationCode] = useState(null);

  // Call the api to get verification code
  useEffect(() => {
    axios
      .get(`http://10.0.2.2:3000/dev/api/v1/client/${route.params.mobileNo}`)
      .then(response => {
        Alert.alert('OTP code', `Your OTP code is ${response.data.toString()}`);
        setVerificationCode(response.data);
      })
      .catch(err => {
        Alert.alert(err.response.data.toString());
      });
  }, [resendClicked, route.params.mobileNo]);

  // Navigate to the Next screen according to previous state
  const goToNextScreen = () => {
    const routes = navigation.getState()?.routes; // Get the previous route name
    const prevRoute = routes[routes.length - 2]; // -2 because -1 is the current route
    if (prevRoute.name === 'SignUp') {
      navigation.navigate('SelectArea', {mobileNo});
    } else {
      navigation.navigate('Tab');
    }
  };

  return (
    <SafeAreaView className="flex-1">
      <StatusBar backgroundColor={Colors.PrimaryWhite} />
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Main container */}
        <View style={{marginHorizontal: RPW(8), marginVertical: RPH(10)}}>
          <View>
            <TouchableOpacity
              onPress={() => {
                navigation.goBack();
              }}>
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
                // eslint-disable-next-line eqeqeq
                if (verificationCode == value.verificationCode) {
                  goToNextScreen();
                } else {
                  Alert.alert('Verification code is Invalid');
                }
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
            <TouchableOpacity
              onPress={() =>
                resendClicked === false
                  ? setResendClicked(true)
                  : setResendClicked(false)
              }>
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
