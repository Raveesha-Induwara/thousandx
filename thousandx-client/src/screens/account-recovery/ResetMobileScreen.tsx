import {
  Dimensions,
  Keyboard,
  ScrollView,
  Text,
  View,
  KeyboardAvoidingView,
} from 'react-native';
import React, {useCallback, useState} from 'react';
import Form from '../../components/form';
import {Colors} from '../../utils/Colors';
import {Button} from '../../components/rneui';
import {useTranslation} from 'react-i18next';
import {useNav} from '../../navigation/RootNavigation';
import {useConnection} from '@sezenta/react-native-connection';
import {setValidationErrors} from '../../common/Utils';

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

export const ResetMobileScreen = () => {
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
          phone: values.newPhone,
        });
        const {tokens} = resp.data;
        await connection.login(tokens.accessToken, tokens.refreshToken);
        navigation.navigate('Verification', {
          phone: values.newPhone,
          mode: 'login',
        });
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
    <KeyboardAvoidingView className="flex-1">
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Main container */}
        <View style={{marginHorizontal: RPW(8), marginVertical: RPH(10)}}>
          <View className="my-8 items-center">
            <Text className="text-2xl font-extrabold text-primaryBlack">
              {t('Reset Mobile Number')}
            </Text>
          </View>

          {/* Form */}
          <View className="justify-around">
            <Form form={form} onFinish={submit}>
              <Form.Items
                schema={[
                  {
                    id: 'newPhone',
                    type: 'phone',
                    name: t('Enter new mobile number'),
                    props: {
                      placeholder: t('New mobile number'),
                      defaultCountry: 'LK',
                    },
                    options: {
                      rules: [
                        {
                          required: true,
                          message: 'Mobile number is required',
                        },
                        {
                          validator: 'phone',
                          message: 'Invalid phone number',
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
          title={t('Request OTP')}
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
