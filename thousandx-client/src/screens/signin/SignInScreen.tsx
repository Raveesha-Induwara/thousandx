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
import {ScrollView, TouchableOpacity} from '../../components/rneui';
import {PrimaryButton} from '../../components/PrimaryButton';
import {useNav} from '../../navigation/RootNavigation';
import {useTranslation} from 'react-i18next';
import Form from '../../components/form';
import axios from 'axios';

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
  const [mobileNo, setMobileNo] = useState('');
  const [error, setError] = useState(null);

  // Call create new user api
  useEffect(() => {
    axios
      .get(`http://10.0.2.2:3000/dev/api/v1/client/login/${mobileNo}`)
      .then(() => {
        navigation.navigate('Verification', {mobileNo});
      })
      .catch(err => {
        if (err.response && mobileNo !== '') {
          setError(err.response.data.message);
        }
      });
  }, [mobileNo, navigation]);

  return (
    <SafeAreaView className="flex-1">
      <StatusBar backgroundColor={Colors.PrimaryWhite} />
      <KeyboardAvoidingView>
        <ScrollView
          showsVerticalScrollIndicator={false}
          style={{backgroundColor: Colors.PrimaryWhite}}>
          <View style={{marginHorizontal: RPW(8), marginVertical: RPH(10)}}>
            <View className="my-8 items-center">
              <Text className="text-3xl font-extrabold text-primaryBlack">
                Welcome back!
              </Text>
              <Text className="mt-3 text-lg font-bold text-secondaryBlack">
                Login to your account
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
            <View>
              <Form
                form={form}
                onFinish={value => {
                  setMobileNo(value.mobileNo);
                }}>
                <Form.Items
                  schema={[
                    {
                      id: 'mobileNo',
                      type: 'phone',
                      name: 'Mobile number',
                      props: {
                        placeholder: 'Mobile number',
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

            {/*conditional Rendering to display error message */}
            <View className="-mt-7">
              {error != null ? (
                <Text className="text-red-500 text-sm">{error}</Text>
              ) : (
                <Text />
              )}
            </View>

            {/* Recover account */}
            <TouchableOpacity
              className="-mt-2 mb-6 flex-row justify-end"
              onPress={() => navigation.navigate('RecoverAccount')}>
              <Text className="text-lg font-bold text-secondaryBlue">
                Recover Account
              </Text>
            </TouchableOpacity>

            {/* Button component */}
            <PrimaryButton text="Login" action={form.submit} flag={true} />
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
