import React, {useCallback, useState} from 'react';
import {Dimensions, SafeAreaView, StatusBar, Text, View} from 'react-native';
import {Button, ScrollView, TouchableOpacity} from '../../components/rneui';
import {Colors} from '../../utils/Colors';
import {useTranslation} from 'react-i18next';
import {Screen, useNav} from '../../navigation/RootNavigation';
import FontAwesome6 from 'react-native-vector-icons/FontAwesome6';
import Form from '../../components/form';
import {useConnection} from '@sezenta/react-native-connection';
import {setValidationErrors} from '../../common/Utils.ts';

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
  const {phone, mode} = route.params;
  const navigation = useNav();
  const {t} = useTranslation();
  const [form] = Form.useForm();
  const [resendClicked, setResendClicked] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const connection = useConnection();

  // Call the api to get verification code
  // useEffect(() => {
  //   axios
  //     .get(`http://10.0.2.2:3000/dev/api/v1/client/${route.params.phone}`)
  //     .then(response => {
  //       Alert.alert('OTP code', `Your OTP code is ${response.data.toString()}`);
  //       setVerificationCode(response.data);
  //     })
  //     .catch(err => {
  //       Alert.alert(err.response.data.toString());
  //     });
  // }, [resendClicked, route.params.phone]);

  // Navigate to the Next screen according to previous state
  // const goToNextScreen = () => {
  //   const routes = navigation.getState()?.routes; // Get the previous route name
  //   const prevRoute = routes[routes.length - 2]; // -2 because -1 is the current route
  //   if (prevRoute.name === 'SignUp') {
  //     navigation.navigate('SelectArea', {phone});
  //   } else {
  //     navigation.navigate('Tab');
  //   }
  // };

  const submit = useCallback(
    async (values: any) => {
      setLoading(true);
      try {
        const resp = await connection.post(`auth/${mode}/client`, {
          phone,
          otp: values.otp,
        });
        const {tokens} = resp.data;
        await connection.login(tokens.accessToken, tokens.refreshToken);
        if (mode === 'signup') {
          navigation.navigate('SelectArea', {phone: phone});
        } else {
          navigation.navigate('Tab');
        }
      } catch (e: any) {
        if (!setValidationErrors(form, e)) {
          console.error('Error', e);
        }
      } finally {
        setLoading(false);
      }
    },
    [connection, form, mode, navigation, phone],
  );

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
              {t('Verification')}
            </Text>
            <Text className="mt-3 text-lg font-bold text-SecondaryGrey">
              {t('Please enter OTP that we send to the mobile number')}
            </Text>
          </View>

          {/* Form */}
          <View className="-mt-5 justify-around">
            <Form
              form={form}
              onFinish={submit}
              // if (verificationCode === value.verificationCode) {
              //   goToNextScreen();
              // } else {
              //   Alert.alert('Verification code is Invalid');
              // }
            >
              <Form.Items
                schema={[
                  {
                    id: 'otp',
                    type: 'number',
                    options: {
                      rules: [
                        {
                          required: true,
                          message: 'Verification code is required',
                        },
                        {
                          len: 6,
                          message: 'Verification code is only 6 digit number',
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
              {t("Didn't you get sms?")}
            </Text>
            <TouchableOpacity
              onPress={() =>
                resendClicked === false
                  ? setResendClicked(true)
                  : setResendClicked(false)
              }>
              <Text className="text-xl font-bold text-secondaryBlue">
                {'   '}
                {t('Resend Code')}
              </Text>
            </TouchableOpacity>
          </View>

          {/* Button */}
          <View className="my-8">
            <Button
              title="Verify"
              buttonStyle={{backgroundColor: Colors.SecondaryBlue}}
              loading={loading}
              onPress={form.submit}
            />
          </View>

          {/* Reset account */}
          <TouchableOpacity
            className="-mt-3 flex-row justify-end"
            onPress={() => navigation.navigate('RecoverAccount')}>
            <Text className="text-lg font-semibold text-secondaryBlue">
              {t('Recover Account')}
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
