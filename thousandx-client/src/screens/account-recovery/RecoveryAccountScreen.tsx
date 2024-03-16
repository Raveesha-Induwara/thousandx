import React, {useEffect, useState} from 'react';
import {
  Dimensions,
  Image,
  KeyboardAvoidingView,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {Colors} from '../../utils/Colors';
import {ScrollView} from '../../components/rneui';
import Form from '../../components/form';
import {useNav} from '../../navigation/RootNavigation';
import {useTranslation} from 'react-i18next';
import {PrimaryButton} from '../../components/PrimaryButton';
import axios from 'axios';
import {EmailVerificationScreen} from './EmailVerificationScreen';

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
  const [form] = Form.useForm();
  const [mail, setMail] = useState('');
  const [error, setError] = useState(null);

  // Call create new user api
  // useEffect(() => {
  //   axios
  //     .get(`http://10.0.2.2:3000/dev/api/v1/client/login/${mail}`)
  //     .then(response => {
  //       setMail(response.data.email);
  //       navigation.navigate('EmailVerification', {mail: mail});
  //     })
  //     .catch(err => {
  //       if (err.response && mail !== '') {
  //         setError(err.response.data.message);
  //       }
  //     });
  // }, [mail, navigation]);

  return (
    <SafeAreaView className="flex-1">
      <StatusBar backgroundColor={Colors.PrimaryWhite} />
      <KeyboardAvoidingView>
        <ScrollView
          showsVerticalScrollIndicator={false}
          style={{backgroundColor: Colors.PrimaryWhite}}>
          <View style={{marginHorizontal: RPW(8), marginVertical: RPH(10)}}>
            <View className="my-8 items-center">
              <Text className="text-2xl font-extrabold text-primaryBlack">
                We need to verify your identity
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
                We can help recover your account. First, enter your email and
                follow the instructions below.
              </Text>
            </View>

            {/* Form */}
            <View className="mt-5">
              <Form
                form={form}
                onFinish={value => {
                  setMail(value.recoveryEmail);
                  navigation.navigate('EmailVerification', {
                    mail: value.recoveryEmail,
                  });
                }}>
                <Form.Items
                  schema={[
                    {
                      id: 'recoveryEmail',
                      type: 'email',
                      name: 'Recovery email',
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

            {/*conditional Rendering to display error message */}
            <View className="-mt-7">
              {error != null ? (
                <Text className="text-red-500 text-sm">{error}</Text>
              ) : (
                <Text />
              )}
            </View>

            {/* Button component */}
            <View className="my-5">
              <PrimaryButton text="Continue" action={form.submit} flag={true} />
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  imageStyle: {
    height: RPH(30),
    resizeMode: 'contain',
  },
});
