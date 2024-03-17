import React, {useCallback, useState} from 'react';
import {Dimensions, StatusBar, View} from 'react-native';
import {
  Button,
  SafeAreaView,
  ScrollView,
  Text,
  TouchableOpacity,
} from '../../components/rneui';
import {Colors} from '../../utils/Colors';
import {useNav} from '../../navigation/RootNavigation';
import {useTranslation} from 'react-i18next';
import FontAwesome6 from 'react-native-vector-icons/FontAwesome6';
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

export const SignUpScreen: React.FC = () => {
  const navigation = useNav();
  const {t} = useTranslation();
  const [form] = Form.useForm();
  // ===================================================
  // const [userName, setUserName] = useState(null);
  // const [mobileNo, setMobileNo] = useState('');
  // const [error, setError] = useState(null);
  const [loading, setLoading] = useState<boolean>(false);
  const connection = useConnection();

  // Call create new user api
  // useEffect(() => {
  //   axios
  //     .post('http://10.0.2.2:3000/dev/api/v1/client', {
  //       name: userName,
  //       mobileNo: mobileNo,
  //     })
  //     .then(() => {
  //       setError(null);
  //       navigation.navigate('Verification', {mobileNo});
  //     })
  //     .catch(err => {
  //       if (err.response && userName != null) {
  //         setError(err.response.data.message);
  //       }
  //     });
  // }, [userName, mobileNo, navigation]);
  // // ===================================================

  const submit = useCallback(
    async (values: any) => {
      setLoading(true);
      try {
        await connection.post('auth/signup/client/create-otp', values);
        navigation.navigate('Verification', {
          phone: values.phone,
          mode: 'signup',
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
    <SafeAreaView className="flex-1">
      <StatusBar backgroundColor={Colors.PrimaryWhite} />
      <ScrollView
        showsVerticalScrollIndicator={false}
        style={{backgroundColor: Colors.PrimaryWhite}}>
        <View style={{marginHorizontal: RPW(8), marginVertical: RPH(10)}}>
          <View>
            <TouchableOpacity
              // Navigate to the Welcome screen
              onPress={() => {
                navigation.goBack();
              }}>
              <FontAwesome6
                name="angle-left"
                size={35}
                color={Colors.PrimaryBlack}
              />
            </TouchableOpacity>
          </View>
          <View className="my-10 items-center">
            <Text className="text-3xl font-extrabold text-primaryBlack">
              Sign Up
            </Text>
            <Text className="mt-3 text-lg font-bold text-SecondaryGrey">
              Create your account
            </Text>
          </View>
          {/* Form */}
          <Form form={form} onFinish={submit}>
            <Form.Items
              schema={[
                {
                  id: 'phone',
                  type: 'phone',
                  name: 'Mobile number',
                  props: {
                    placeholder: 'Mobile number',
                    defaultCountry: 'LK',
                  },
                  options: {
                    rules: [
                      {required: true, message: 'Mobile number is required'},
                      {
                        validator: 'phone',
                        message: 'Invalid phone number',
                      },
                    ],
                  },
                },
                // {
                //   id: 'name',
                //   type: 'email',
                //   name: 'User name',
                //   props: {placeholder: 'User name'},
                //   options: {
                //     rules: [{required: true, message: 'User name is required'}],
                //   },
                // },
              ]}
            />
          </Form>

          {/*conditional Rendering to display error message */}
          {/*<View className="-mt-5">*/}
          {/*  {error != null ? (*/}
          {/*    <Text className="text-red-500 text-sm">{error}</Text>*/}
          {/*  ) : (*/}
          {/*    <Text />*/}
          {/*  )}*/}
          {/*</View>*/}

          {/* Call button component */}
          <View className="mt-5">
            <Button
              loading={loading}
              title="Request OTP"
              onPress={() => form.submit()}
            />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
