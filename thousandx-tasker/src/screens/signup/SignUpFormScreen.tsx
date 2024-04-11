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

export const SignUpFormScreen = () => {
  const navigation = useNav();
  const {t} = useTranslation();
  const [form] = Form.useForm();
  const [loading, setLoading] = useState<boolean>(false);
  // const connection = useConnection();
  const [isMobileNumberEntered, setIsMobileNumberEntered] = useState<boolean>(false);

  // const submit = useCallback(
  //   async (values: any) => {
  //     setLoading(true);
  //     try {
  //       await connection.post('auth/login/client/create-otp', values);
  //       navigation.navigate('Verification', {
  //         phone: values.phone,
  //         mode: 'login',
  //       });
  //     } catch (e) {
  //       if (!setValidationErrors(form, e)) {
  //         console.error('Error', e);
  //       }
  //     } finally {
  //       setLoading(false);
  //     }
  //   },
  //   [connection, form, navigation],
  // );

  // const submit = navigation.navigate('SignInVerification')

  const handleFormChange = () => {
    setIsMobileNumberEntered(!!form.getFieldValue('phone'));
  };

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
            {t('Get Started Already')}!
          </Text>
          <Text className="mt-3 text-lg font-semibold text-secondaryBlack">
            {t('Create an Account in seconds')}
          </Text>
        </View>

        {/* Form */}
        <Form form={form} onValuesChange={handleFormChange}
        // onFinish={navigation.navigate('Verification',{phone: values.phone,})}
        >
          <Form.Items
            schema={[
              {
                id: 'name',
                type: 'string',
                name: t('Full Name'),
                props: {
                  placeholder: t('Type name'),
                },
                options: {
                  rules: [
                    {
                      required: true,
                      message: t('Full name is required'),
                    },
                  ],
                },
              },
              {
                id: 'district',
                type: 'string',
                name: t('Select District'),
                props: {
                  placeholder: t('select district'),
                },
                options: {
                  rules: [
                    {
                      required: true,
                      message: t('District is required'),
                    },
                  ],
                },
              },
              {
                id: 'district',
                type: 'string',
                name: t('Select District'),
                props: {
                  placeholder: t('select district'),
                },
                options: {
                  rules: [
                    {
                      required: true,
                      message: t('District is required'),
                    },
                  ],
                },
              },
            ]}
          />
        </Form>
      </ScrollView>

      {/* Button */}
      <View className="mb-8">
        <Button
          loading={loading}
          title={t('SignUp')}
          buttonStyle={{
            marginHorizontal: RPW(8),
            backgroundColor: Colors.SecondaryBlue,
          }}
          // onPress={() => {
          //   // navigation.navigate('SignInVerification')
          //   // Keyboard.dismiss();
          //   // form.submit();
            
          // }}

          onPress={() => {
            navigation.navigate('MobileNumber')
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
