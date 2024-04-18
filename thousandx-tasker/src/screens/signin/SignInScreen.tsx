import React, {useCallback, useState} from 'react';
import {
  Dimensions,
  KeyboardAvoidingView,
  StyleSheet,
  View,
  Keyboard,
  Image,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import {Text, Button} from '../../components/rneui';
import {useNav} from '../../navigation/RootNavigation';
import {useTranslation} from 'react-i18next';
import Form from '../../components/form';
import {useConnection} from '@sezenta/react-native-connection';
import {setValidationErrors} from '../../common/Utils.ts';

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
  const [loading, setLoading] = useState<boolean>(false);
  const connection = useConnection();

  const submit = useCallback(
    async (values: any) => {
      setLoading(true);
      let phoneNo = values.phone;
      if (phoneNo[0] === '0') {
        phoneNo = phoneNo.substring(1);
      }
      const phone = '+94' + phoneNo;
      try {
        await connection.post('auth/login/tasker/create-otp', {phone: phone});
        navigation.navigate('Verification', {
          phone: phone,
          mode: 'login',
        });
      } catch (e) {
        if (!setValidationErrors(form, e)) {
          console.error('Error', e);
        }
      } finally {
        setLoading(false);
      }
    },
    [connection, form, navigation],
  );

  return (
    <KeyboardAvoidingView className="flex-1 bg-primaryWhite">
      <ScrollView
        showsVerticalScrollIndicator={false}
        style={{
          marginHorizontal: RPW(8),
          marginTop: RPH(10),
        }}>
        <View className="my-8 items-center">
          <Text className="text-2xl font-semibold text-primaryBlack">
            {t('Welcome back')}!
          </Text>
          <Text className="mt-3 text-lg font-normal text-secondaryBlack">
            {t('Login to your account')}
          </Text>
        </View>

        {/* Image */}
        <View className="my-5 items-center">
          <Image
            source={require('../../assets/app-images/login.png')}
            style={styles.imageStyle}
          />
        </View>

        {/* Form */}
        <Form form={form} onFinish={submit}>
          <Form.Items
            schema={[
              {
                id: 'phone',
                type: 'phone',
                name: t('Mobile number'),
                props: {
                  placeholder: t('Mobile number'),
                  defaultCountry: 'LK',
                },
                options: {
                  rules: [
                    {
                      required: true,
                      message: t('Mobile number is required'),
                    },
                    {
                      validator: 'phone',
                      message: t('Invalid phone number'),
                    },
                  ],
                },
              },
            ]}
          />
        </Form>

        {/* Recover account */}
        <TouchableOpacity
          className="-mt-2 mb-6 flex-row justify-end"
          //</ScrollView>onPress={() => navigation.navigate('RecoverAccount')}
        >
          <Text className="text-base font-semibold text-secondaryBlue">
            {t('Recover Account')}
          </Text>
        </TouchableOpacity>
      </ScrollView>
      {/* Button */}
      <View className="mb-8" style={{marginHorizontal: RPW(8)}}>
        <Button
          loading={loading}
          title={t('Request OTP')}
          secondary
          onPress={() => {
            Keyboard.dismiss();
            form.submit();
          }}
        />
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  imageStyle: {
    height: RPH(30),
    resizeMode: 'contain',
  },
});
