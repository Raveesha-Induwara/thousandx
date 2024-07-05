import React, {useCallback, useState} from 'react';
import {
  Dimensions,
  SafeAreaView,
  View,
  TouchableOpacity,
  Keyboard,
  KeyboardAvoidingView,
} from 'react-native';
import {Text, Button} from '../../components/rneui';
import {Colors} from '../../utils/Colors';
import {useTranslation} from 'react-i18next';
import {Screen, useNav} from '../../navigation/RootNavigation';
import FontAwesome6 from 'react-native-vector-icons/FontAwesome6';
import Form from '../../components/form';
import {useConnection} from '@sezenta/react-native-connection';
import {setValidationErrors} from '../../common/Utils.ts';
// import messaging from '@react-native-firebase/messaging';
// import firestore from '@react-native-firebase/firestore';
// import auth from '@react-native-firebase/auth';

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
  const [resendClicked, setResendClicked] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const connection = useConnection();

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

  //Retrieves the FCM token for the device
  // const getToken = async () => {
  //   console.log('Token2');
  //   const token = await messaging().getToken();
  //   console.log('Token', token);
  //   console.log('User ID', user._id);
  //   const res2 = await connection.post(`notification/fcm-token`, JSON.stringify({userID: user._id, fcmToken: token}));
  //   console.log("fcm token data", res2.data)
  // };

  // useEffect(() => {
  //   requestUserPermission();
  //   getToken();
  // }, []);

  return (
    <SafeAreaView className="flex-1">
      {/* Main container */}
      <KeyboardAvoidingView
        className="flex-1"
        style={{
          backgroundColor: Colors.PrimaryWhite,
          paddingHorizontal: RPW(6),
          paddingVertical: RPH(6),
        }}>
        <View>
          <TouchableOpacity
            onPress={() => {
              navigation.goBack();
            }}>
            <FontAwesome6
              name="angle-left"
              size={30}
              color={Colors.PrimaryBlack}
            />
          </TouchableOpacity>
        </View>

        <View className="my-10">
          <Text className="text-2xl font-semibold text-primaryBlack">
            {t('Verification')}
          </Text>
          <Text className="mt-3 text-base font-normal text-SecondaryGrey">
            {t('Please enter OTP that we send to the mobile number')}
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
                        len: 6,
                        message: t('Verification code is only 6 digit number'),
                      },
                    ],
                  },
                },
              ]}
            />
          </Form>
        </View>

        {/* Resend verification code */}
        <View className="-mt-1 flex-row flex-wrap">
          <Text className="text-base font-normal text-primaryBlack">
            {t("Didn't you get sms?")}
          </Text>
          <TouchableOpacity
            className="items-start"
            onPress={() =>
              resendClicked === false
                ? setResendClicked(true)
                : setResendClicked(false)
            }>
            <Text className="text-base font-semibold text-secondaryBlue">
              {' '}
              {t('Resend Code')}
            </Text>
          </TouchableOpacity>
        </View>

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
        <TouchableOpacity
          className="-mt-3 flex-row justify-end"
          onPress={() => navigation.navigate('RecoverAccount')}>
          <Text className="text-base font-semibold text-secondaryBlue">
            {t('Recover Account')}
          </Text>
        </TouchableOpacity>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};
