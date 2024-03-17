import {
  Dimensions,
  SafeAreaView,
  ScrollView,
  StatusBar,
  Text,
  View,
} from 'react-native';
import React from 'react';
import {PrimaryButton} from '../../components/PrimaryButton';
import Form from '../../components/form';
import {Colors} from '../../utils/Colors';
import {useTranslation} from 'react-i18next';
import {Screen, useNav} from '../../navigation/RootNavigation';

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
  const [form] = Form.useForm();

  return (
    <SafeAreaView className="flex-1">
      <StatusBar backgroundColor={Colors.PrimaryWhite} />
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Main container */}
        <View style={{marginHorizontal: RPW(8), marginVertical: RPH(10)}}>
          <View className="my-8 items-center">
            <Text className="text-2xl font-extrabold text-primaryBlack">
              Reset Mobile Number
            </Text>
          </View>

          {/* Form */}
          <View className="justify-around">
            <Form
              form={form}
              onFinish={value => {
                navigation.navigate('Verification', {
                  mobileNo: value.newMobileNo,
                });
              }}>
              <Form.Items
                schema={[
                  {
                    id: 'newMobileNo',
                    type: 'phone',
                    name: 'Enter new mobile number',
                    props: {
                      placeholder: 'New mobile number',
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

          {/* Custom button component */}
          <View className="mb-8">
            <PrimaryButton text="Verify" action={form.submit} flag={true} />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
