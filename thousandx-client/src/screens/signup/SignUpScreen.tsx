import React, {useState} from 'react';
import {View, TextInput, StatusBar, Dimensions} from 'react-native';
import {
  SafeAreaView,
  ScrollView,
  Text,
  TouchableOpacity,
} from '../../components/rneui';
import {Colors} from '../../utils/Colors';
import {useNav} from '../../navigation/RootNavigation';
import {useTranslation} from 'react-i18next';
import FontAwesome6 from 'react-native-vector-icons/FontAwesome6';
import {PrimaryButton} from '../../components/PrimaryButton';
import Form from '../../components/form';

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

  const [number, setNumber] = useState<string>('+94');

  // Allow only numeric input and limit to 10 characters
  const handleInputChange = (text: string) => {
    const sanitizedText = text.replace(/[^0-9]/g, '').slice(0, 10);
    setNumber(sanitizedText);
  };

  // Navigate to the OTP screen
  const goToRequestOTPScreen = () => {
    navigation.navigate('Verification');
  };
  // Navigate to the Welcome screen
  const goToBackScreen = () => {
    navigation.navigate('Welcome');
  };

  return (
    <SafeAreaView className="flex-1">
      <StatusBar backgroundColor={Colors.PrimaryWhite} />
      <ScrollView
        showsVerticalScrollIndicator={false}
        style={{backgroundColor: Colors.PrimaryWhite}}>
        <View style={{marginHorizontal: RPW(8), marginVertical: RPH(10)}}>
          <View>
            <TouchableOpacity onPress={goToBackScreen}>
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
          <View>
            <View className="mb-5">
              {/* Mobile number field */}
              <Text className="mb-5 text-lg font-semibold text-primaryBlack">
                Enter your mobile number
              </Text>
              <TextInput
                className="px-5 py-3 text-xl text-primaryBlack font-semibold border-2 rounded-md border-SecondaryGrey"
                keyboardType="numeric"
                placeholder="Enter mobile number"
                value={number}
                maxLength={10}
                onChangeText={handleInputChange}
              />
            </View>

            {/* User name field */}
            <View className="mb-5">
              <Text className="mb-5 text-lg font-semibold text-primaryBlack">
                Username
              </Text>
              <TextInput
                className="px-5 py-3 text-xl text-primaryBlack font-semibold border-2 rounded-md border-SecondaryGrey"
                placeholder="Enter user name"
                keyboardType="default"
              />
            </View>

            {/* <Form
              form={form}
              onFinish={value => {
                navigation.navigate('Sample', value);
              }}>
              <Form.Items
                schema={[
                  {
                    id: 'mobile_no',
                    type: 'mobile_no',
                    name: 'Enter your mobile number',
                    props: {placeholder: 'Mobile number'},
                    options: {
                      rules: [
                        {required: true, message: 'Username is required'},
                        {
                          type: 'email',
                          message: 'Username should be a valid email',
                        },
                      ],
                    },
                  },
                  {
                    id: 'username',
                    type: 'username',
                    name: 'User name',
                    //style: {styles.InputField},
                    props: {placeholder: 'User name'},
                    options: {
                      rules: [
                        {required: true, message: 'User name is required'},
                      ],
                    },
                  },
                ]}
              />
            </Form> */}
          </View>
          {/* Call button component */}
          <View className="mt-5">
            <PrimaryButton
              text="Request OTP"
              action={goToRequestOTPScreen}
              flag={true}
            />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

// const styles = StyleSheet.create({
//   InputField: {

//   },
// });
