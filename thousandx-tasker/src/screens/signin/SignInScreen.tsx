import React, {useCallback, useState} from 'react';
import {
  Dimensions,
  KeyboardAvoidingView,
  StyleSheet,
  View,
  Keyboard,
  Image,
} from 'react-native';
import {Button, Text} from '../../components/rneui';
import {Colors} from '../../utils/Colors';
import {ScrollView, TouchableOpacity} from '../../components/rneui';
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
      try {
        // await connection.post('auth/login/client/create-otp', values);
        navigation.navigate('Verification', {
          phone: values.phone,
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

  //const submit = navigation.navigate('Verification')

  return (
    <KeyboardAvoidingView className="flex-1 bg-primaryWhite">
      <ScrollView
        showsVerticalScrollIndicator={false}
        style={{
          marginHorizontal: RPW(8),
          marginTop: RPH(10),
        }}>
        <View className="items-center my-8">
          <Text className="text-2xl font-semibold text-primaryBlack">
            {t('Welcome back')}!
          </Text>
          <Text className="mt-3 font-base semibold text- text-secondaryBlack">
            {t('Login to your account')}
          </Text>
        </View>

        {/* Image */}
        <View className="items-center my-5">
          <Image
            source={require('../../assets/app-images/login.png')}
            style={styles.imageStyle}
          />
        </View>

        {/* Form */}
        <View className="mt-5">
          <Form
            form={form}
            onFinish={submit}>
            <Form.Items
              schema={[
                {
                  id: 'phone',
                  type: 'phone',
                  name: t('Mobile number'),
                  props: {
                    //placeholder: t('Enter mobile number'),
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
        </View>
        {/* Recover account */}
        <TouchableOpacity
          className="flex-row justify-end mb-6 "
          // onPress={() => navigation.navigate('RecoverAccount')}
        >
          <Text className="text-base font-semibold text-secondaryBlue">
            {t('Recover Account')}
          </Text>
        </TouchableOpacity>
      </ScrollView>
      {/* Button */}
      <View className="mx-6 mb-8">
        <Button
          loading={loading}
          title={t('Login')}
          onPress={() => {
            Keyboard.dismiss();
            form.submit();
          }}
          secondary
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
