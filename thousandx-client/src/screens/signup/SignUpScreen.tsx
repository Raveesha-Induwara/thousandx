import React, {useCallback, useRef, useState} from 'react';
import {
  Dimensions,
  Keyboard,
  StyleSheet,
  View,
  KeyboardAvoidingView,
  Image,
  ScrollView,
} from 'react-native';
import {Text, Button} from '../../components/rneui';
import {useNav} from '../../navigation/RootNavigation';
import {useTranslation} from 'react-i18next';
import Form from '../../components/form';
import {useConnection} from '@sezenta/react-native-connection';
import {setValidationErrors} from '../../common/Utils.ts';
import PhoneInput from 'react-native-phone-number-input';
import {Colors} from '../../utils/Colors.ts';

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

export const SignUpScreen: React.FC = () => {
  const navigation = useNav();
  const {t} = useTranslation();
  const [form] = Form.useForm();
  const [loading, setLoading] = useState<boolean>(false);
  const connection = useConnection();
  const phoneInput = useRef<PhoneInput>(null);
  const [value, setValue] = useState<string>('');
  const [errorMsg, setErrorMsg] = useState<string>();
  const [validInput, setValidInput] = useState<boolean>(true);
  const [validPhone, setValidPhone] = useState<string>();

  const submit = useCallback(
    async (values: any) => {
      setLoading(true);
      try {
        await connection.post('auth/signup/client/create-otp', {
          phone: validPhone,
        });
        navigation.navigate('Verification', {
          phone: validPhone,
          mode: 'signup',
          ...values,
        });
      } catch (e: any) {
        if (setValidationErrors(form, e)) {
          setValidInput(true);
          const response = e.response.data; //{"validationErrors":{"phone":["Phone number is not registered"]}}
          const error = response.validationErrors;
          setErrorMsg(error.phone[0]);
        }
      } finally {
        setLoading(false);
      }
    },
    [connection, form, navigation, validPhone],
  );

  const phoneValidator = async () => {
    if (value !== '') {
      const checkValid = phoneInput.current?.isValidNumber(value);
      if (checkValid) {
        setValidInput(false);
        let phoneNo = value;
        if (value[0] === '0') {
          phoneNo = phoneNo.substring(1);
        }
        const countryCode = await phoneInput.current?.getCallingCode();
        const formattedCountryCode = `+${countryCode}`;
        const finalValue = formattedCountryCode + phoneNo;
        setValidPhone(finalValue);
      } else {
        setValidInput(true);
        setErrorMsg(t('Invalid phone number'));
      }
    } else {
      setErrorMsg(t('Mobile number is required'));
    }
  };

  return (
    <KeyboardAvoidingView className="flex-1 bg-primaryWhite">
      <ScrollView
        showsVerticalScrollIndicator={false}
        style={{
          marginHorizontal: RPW(6),
          marginTop: RPH(6),
        }}>
        <View className="my-8 items-center">
          <Text className="text-2xl font-semibold text-primaryBlack">
            {t('Sign Up')}
          </Text>
          <Text className="mt-3 text-lg font-normal text-secondaryBlack">
            {t('Create your account')}
          </Text>
        </View>

        {/* Image */}
        <View className="my-5 items-center">
          <Image
            source={require('../../assets/app-images/login.png')}
            style={styles.imageStyle}
          />
        </View>

        <View>
          <View className="content-center">
            <Form form={form} onFinish={submit}>
              <Form.Items
                schema={[
                  {
                    id: 'firstName',
                    type: 'string',
                    name: t('First Name'),
                    props: {placeholder: t('First Name')},
                    options: {
                      rules: [
                        {required: true, message: t('First Name is required')},
                      ],
                    },
                  },
                  {
                    id: 'lastName',
                    type: 'string',
                    name: t('Last Name'),
                    props: {placeholder: t('Last Name')},
                    options: {
                      rules: [
                        {required: true, message: t('Last Name is required')},
                      ],
                    },
                  },
                ]}
              />
            </Form>
          </View>

          {/* phone input */}
          <View>
            <Text className="mb-1 font-medium">Phone Number</Text>
          </View>
          <PhoneInput
            ref={phoneInput}
            defaultValue={''}
            defaultCode="LK"
            containerStyle={styles.container}
            textContainerStyle={styles.textContainer}
            textInputStyle={styles.textStyle}
            onChangeText={text => {
              setValue(text);
              setValidInput(false);
            }}
          />

          {/* Display error msg */}
          {validInput && (
            <View className="mt-1">
              <Text className="text-red-500 text-sm">{errorMsg}</Text>
            </View>
          )}
        </View>
      </ScrollView>

      {/* Button */}
      <View className="mt-2 mb-8" style={{marginHorizontal: RPW(6)}}>
        <Button
          loading={loading}
          title={t('Request OTP')}
          secondary
          onPress={() => {
            Keyboard.dismiss();
            phoneValidator();
            form.submit();
          }}
        />
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  imageStyle: {
    height: RPH(25),
    resizeMode: 'contain',
  },
  container: {
    width: 'auto',
    height: 55,
    borderWidth: 2.5,
    borderColor: '#9ca3af',
    borderRadius: 6,
    backgroundColor: Colors.PrimaryWhite,
  },
  textContainer: {
    paddingVertical: -5,
    paddingHorizontal: 0,
    backgroundColor: Colors.PrimaryWhite,
  },
  textStyle: {
    fontSize: 18,
    letterSpacing: 1,
  },
});
