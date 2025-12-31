import React, {useCallback, useState} from 'react';
import {
  Alert,
  Dimensions,
  Keyboard,
  SafeAreaView,
  StatusBar,
  Text,
  View,
} from 'react-native';
import {Button, ScrollView, TouchableOpacity} from '../../components/rneui';
import {Colors} from '../../utils/Colors';
import {useTranslation} from 'react-i18next';
import {Screen, useNav} from '../../navigation/RootNavigation';
import Form from '../../components/form';
import {useConnection} from '@sezenta/react-native-connection';
import {setValidationErrors} from '../../common/Utils.ts';
import CountDown from 'react-native-countdown-component';
// import messaging from '@react-native-firebase/messaging';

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
  const [loading, setLoading] = useState<boolean>(false);
  const connection = useConnection();
  const [count, setCount] = useState<number>(60);
  const [alertVisible, setAlertVisible] = useState<boolean>(true);

  const submit = useCallback(
    async (values: any) => {
      setLoading(true);
      try {
        const resp = await connection.post(`auth/${mode}/tasker`, {
          phone,
          otp: values.otp,
        });
        setAlertVisible(false);
        if (mode === 'signup') {
          navigation.navigate('SelectRole', {phone});
        } else {
          const {tokens} = resp.data;
          await connection.login(tokens.accessToken, tokens.refreshToken);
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

  const resendCode = useCallback(async () => {
    try {
      await connection.post('auth/request-otp/tasker', {
        phone: phone,
        mode: mode,
      });
    } catch (e) {
      console.error('Error', e);
    }
  }, [connection, mode, phone]);

  //Requests the user's permission to receive notifications
  // async function requestUserPermission(): Promise<void> {
  //   console.log('Token1');
  //   const authStatus = await messaging().requestPermission();
  //   const enabled =
  //     authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
  //     authStatus === messaging.AuthorizationStatus.PROVISIONAL;

  //   if (enabled) {
  //     console.log('Authorization status:', authStatus);
  //   }
  // }

  // //Retrieves the FCM token for the device
  // const getToken = async () => {
  //   console.log('Token2');
  //   const token = await messaging().getToken();
  //   console.log('Token', token);
  // };

  // useEffect(() => {
  //   requestUserPermission();
  //   getToken();
  // }, []);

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
          <View className="justify-around">
            <Form form={form} onFinish={submit}>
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
                Alert.alert(t('OTP has expired'), t('Request new OTP'), [
                  {
                    text: t('Request'),
                    onPress: () => {
                      setCount(count + count * 0.0001);
                      resendCode();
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
          <View className="mb-5 mt-14">
            <Button
              title={t('Verify')}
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
            className="flex-row justify-end -mt-3"
            //</View>onPress={() => navigation.navigate('RecoverAccount')}
          >
            <Text className="text-lg font-semibold text-secondaryBlue">
              {t('Recover Account')}
            </Text>
          </TouchableOpacity> */}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
