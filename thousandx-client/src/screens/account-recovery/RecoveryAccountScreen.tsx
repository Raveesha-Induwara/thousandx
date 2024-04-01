import React, {useCallback, useState} from 'react';
import {
  Dimensions,
  Image,
  KeyboardAvoidingView,
  StyleSheet,
  Text,
  View,
  Keyboard,
} from 'react-native';
import {Colors} from '../../utils/Colors';
import {ScrollView, Button} from '../../components/rneui';
import Form from '../../components/form';
import {useNav} from '../../navigation/RootNavigation';
import {useTranslation} from 'react-i18next';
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

export const RecoveryAccountScreen = () => {
  const navigation = useNav();
  const {t} = useTranslation();
  const connection = useConnection();
  const [form] = Form.useForm();
  const [loading, setLoading] = useState<boolean>(false);

  const submit = useCallback(
    async (values: any) => {
      setLoading(true);
      try {
        const resp = await connection.post('', {
          mail: values.mail,
        });
        const {tokens} = resp.data;
        await connection.login(tokens.accessToken, tokens.refreshToken);
        navigation.navigate('EmailVerification', {mail: values});
      } catch (e: any) {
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
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={{marginHorizontal: RPW(8), marginTop: RPH(10)}}>
          <View className="my-8 items-center">
            <Text className="text-2xl font-extrabold text-primaryBlack">
              {t('We need to verify your identity')}
            </Text>
          </View>

          {/* Image */}
          <View className="-mt-5 items-center">
            <Image
              source={require('../../assets/app-images/access_account.png')}
              style={styles.imageStyle}
            />
          </View>

          <View className="mt-3">
            <Text className="text-primaryBlack text-base">
              {t(
                'We can help recover your account. First, enter your email and follow the instructions below.',
              )}
            </Text>
          </View>

          {/* Form */}
          <View className="mt-5">
            <Form form={form} onFinish={submit}>
              <Form.Items
                schema={[
                  {
                    id: 'mail',
                    type: 'email',
                    name: t('Enter your Recovery email'),
                    props: {placeholder: 'Email address'},
                    options: {
                      rules: [
                        {
                          required: true,
                          message: 'Recovery email is required',
                        },
                        {
                          type: 'email',
                          message: 'Please enter a valid email',
                        },
                      ],
                    },
                  },
                ]}
              />
            </Form>
          </View>
        </View>
      </ScrollView>

      {/* Button */}
      <View className="mb-5" style={{marginHorizontal: RPW(8)}}>
        <Button
          loading={loading}
          title={t('Continue')}
          buttonStyle={{backgroundColor: Colors.SecondaryBlue}}
          onPress={() => {
            Keyboard.dismiss();
            form.submit;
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
