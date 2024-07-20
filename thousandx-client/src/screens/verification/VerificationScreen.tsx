import React, {useCallback, useState} from 'react';
import {
  Dimensions,
  SafeAreaView,
  View,
  TouchableOpacity,
  Keyboard,
  Alert,
  ScrollView,
  StatusBar,
} from 'react-native';
import {Text, Button} from '../../components/rneui';
import {Colors} from '../../utils/Colors';
import {useTranslation} from 'react-i18next';
import {Screen, useNav} from '../../navigation/RootNavigation';
import Form from '../../components/form';
import {useConnection} from '@sezenta/react-native-connection';
import {setValidationErrors} from '../../common/Utils.ts';
import CountDown from 'react-native-countdown-component';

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
  const {phone, mode, firstName, lastName} = route.params;
  const navigation = useNav();
  const {t} = useTranslation();
  const [form] = Form.useForm();
  const connection = useConnection();
  const [loading, setLoading] = useState<boolean>(false);
  const [count, setCount] = useState<number>(60);
  const [alertVisible, setAlertVisible] = useState<boolean>(true);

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
        setAlertVisible(false);
        if (mode === 'signup') {
          navigation.navigate('SelectArea', {firstName, lastName});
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
    [connection, firstName, form, lastName, mode, navigation, phone],
  );

  // const resendCode = useCallback(async () => {
  //   try {
  //     await connection.post('auth/request-otp/client', {
  //       phone: phone,
  //       mode: mode,
  //     });
  //   } catch (e) {
  //     console.error('Error', e);
  //   }
  // }, [connection, mode, phone]);

  return (
    <SafeAreaView className="flex-1 bg-primaryWhite">
      <StatusBar backgroundColor={Colors.PrimaryWhite} />
      <ScrollView
        showsVerticalScrollIndicator={false}
        style={{
          marginHorizontal: RPW(8),
          marginTop: RPH(5),
        }}>
        {/* Main container */}
        <View>
          <View className="mb-5">
            <Text className="text-lg font-normal text-primaryBlack">
              {t('OTP number has been already sent to the mobile number')}
            </Text>
          </View>

          {/* Form */}
          <View className="-mt-5 justify-around">
            <Form form={form} onFinish={submit}>
              <Form.Items
                schema={[
                  {
                    id: 'otp',
                    type: 'number',
                    options: {
                      rules: [
                        {
                          required: true,
                          message: t('Verification code is required'),
                        },
                        {
                          len: 4,
                          message: t(
                            'Verification code is only 4 digit number',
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
          <TouchableOpacity className="flex-row items-center" disabled={true}>
            <Text className="text-base font-normal text-secondaryBlue">
              {t('Resend code in')}
            </Text>
            <CountDown
              until={count}
              size={15}
              style={{width: RPW(8), height: 40}}
              onFinish={() =>
                alertVisible &&
                Alert.alert('OTP has expired', 'Request new OTP', [
                  {
                    text: 'Request',
                    onPress: () => {
                      setCount(count + count * 0.0001);
                      // resendCode();
                    },
                    style: 'cancel',
                  },
                ])
              }
              digitStyle={{backgroundColor: Colors.PrimaryWhite}}
              digitTxtStyle={{
                color: Colors.SecondaryBlue,
              }}
              timeToShow={['S']}
              timeLabels={{s: undefined}}
              running={true}
            />
            <Text className="text-base font-normal text-secondaryBlue">
              {t('seconds')}
            </Text>
          </TouchableOpacity>

          {/* Button */}
          <View className="my-8">
            <Button
              title="Verify"
              secondary
              loading={loading}
              onPress={() => {
                Keyboard.dismiss();
                form.submit();
              }}
            />
          </View>

          {/* Reset account */}
          {/* <TouchableOpacity
          className="-mt-3 flex-row justify-end"
          onPress={() => navigation.navigate('RecoverAccount')}>
          <Text className="text-base font-semibold text-secondaryBlue">
            {t('Recover Account')}
          </Text>
        </TouchableOpacity> */}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
