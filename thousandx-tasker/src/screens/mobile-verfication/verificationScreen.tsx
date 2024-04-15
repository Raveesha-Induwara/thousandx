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
import {SignUpFormScreen} from '../signup/SignUpFormScreen.tsx';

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

  // const submit = useCallback(
  //   async (values: any) => {
  //     setLoading(true);
  //     try {
  //       const resp = await connection.post(`auth/${mode}/client`, {
  //         phone,
  //         otp: values.otp,
  //       });
  //       const {tokens} = resp.data;
  //       await connection.login(tokens.accessToken, tokens.refreshToken);
  //       if (mode === 'signup') {
  //         navigation.navigate('SignUpForm', {phone: phone});
  //       } else {
  //         navigation.navigate('Tab');
  //       }
  //     } catch (e: any) {
  //       if (!setValidationErrors(form, e)) {
  //         console.error('Error', e);
  //       }
  //     } finally {
  //       setLoading(false);
  //     }
  //   },
  //   [connection, form, mode, navigation, phone],
  // );

  return (
    <SafeAreaView className="flex-1 bg-primaryWhite">
      <StatusBar backgroundColor={Colors.PrimaryWhite} />
      <ScrollView
        showsVerticalScrollIndicator={false}
        style={{
          marginHorizontal: RPW(8),
          marginTop: RPH(10),
        }}>
        {/* Main container */}
        <View>
          <View className="mb-10">
            <Text className="text-lg font-normal text-SecondaryGrey">
              {t('OTP number has been already sent to the mobile number')}
            </Text>
          </View>

          {/* Form */}
          <View className="justify-around -mt-5">
            <Form form={form} onFinish={SignUpFormScreen}>
              <Form.Items
                schema={[
                  {
                    id: 'otp',
                    type: 'number',
                    props: {
                      //plaplaceholder: t('Enter verification code'),
                    },
                    options: {
                      rules: [
                        {
                          required: true,
                          message: t('Verification code is required'),
                        },
                        {
                          len: 6,
                          message: t(
                            'Verification code is only 6 digit number',
                          ),
                        },
                      ],
                    },
                  },
                ]}
              />
            </Form>
          </View>

          {/* Resend verification code */}
          <View className="flex-row ">
            <Text className="text-lg font-normal text-primaryBlack">
              {t("Didn't you get sms?")}
            </Text>
            <TouchableOpacity
              onPress={() =>
                resendClicked === false
                  ? setResendClicked(true)
                  : setResendClicked(false)
              }>
              <Text className="text-lg font-semibold text-secondaryBlue">
                {'   '}
                {t('Resend Code')}
              </Text>
            </TouchableOpacity>
          </View>

          {/* Button */}
          <View className="mb-5 mt-14">
            <Button
              title={t('Verify')}
              secondary
              loading={loading}
              //onPress={form.submit}
              onPress={() => {
                if (mode === 'signup') {
                  navigation.navigate('SignUpForm', {phone: phone});
                } else {
                  navigation.navigate('Tab');
                }
              }}
            />
          </View>

          {/* Reset account */}
          <TouchableOpacity
            className="flex-row justify-end -mt-3"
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
