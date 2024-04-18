import {
  Dimensions,
  Image,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useState} from 'react';
import Form from '../../components/form';
import {Colors} from '../../utils/Colors';
import {useTranslation} from 'react-i18next';
import {Screen, useNav} from '../../navigation/RootNavigation';
import {Button} from '../../components/rneui';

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

export const EmailVerificationScreen: Screen<'EmailVerification'> = ({
  route,
}) => {
  const navigation = useNav();
  const {t} = useTranslation();
  const [form] = Form.useForm();
  const [resendClicked, setResendClicked] = useState(false);
  //const [verificationCode, setVerificationCode] = useState(null);

  return (
    <SafeAreaView className="flex-1">
      <StatusBar backgroundColor={Colors.PrimaryWhite} />
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Main container */}
        <View style={{marginHorizontal: RPW(8), marginVertical: RPH(10)}}>
          <View className="my-8 items-center">
            <Text className="text-xl font-extrabold text-primaryBlack">
              {t('Recovery Email Verification')}
            </Text>
          </View>

          {/* Image */}
          <View className="items-center">
            <Image
              source={require('../../assets/app-images/message_sent.png')}
              style={styles.imageStyle}
            />
          </View>

          <View>
            <Text className="text-primaryBlack text-lg text-center">
              {t('A verification code has been send to')} {'\n'}
              <Text className="font-extrabold text-secondaryBlack">
                route.params.mail
              </Text>
            </Text>
          </View>

          {/* Form */}
          <View className="mt-3 justify-around">
            <Form
              form={form}
              onFinish={value => {
                //if (verificationCode == value.verificationCode) {
                navigation.navigate('ResetMobile', {mail: route.params.mail});
                //} else {
                //  Alert.alert('Verification code is Invalid');
                //}
              }}>
              <Form.Items
                schema={[
                  {
                    id: 'verificationCode',
                    type: 'number',
                    options: {
                      rules: [
                        {
                          required: true,
                          message: t('Verification code is required'),
                        },
                        {
                          len: 6,
                          message: t(
                            'Verification code is only 6 digit number',
                          ),
                        },
                      ],
                    },
                  },
                ]}
              />
            </Form>
          </View>

          {/* Resend verification code */}
          <View className="-mt-1 flex-row">
            <Text className="text-xl font-bold text-secondaryBlack">
              {t('Resend')}
            </Text>
            <TouchableOpacity
              onPress={() =>
                resendClicked === false
                  ? setResendClicked(true)
                  : setResendClicked(false)
              }>
              <Text className="text-xl font-bold text-secondaryBlue">
                {'   '}
                {t('verification code')}
              </Text>
            </TouchableOpacity>
          </View>

          <View className="my-8">
            <Button
              loading={false}
              title={t('Verify')}
              secondary
              onPress={form.submit}
            />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  imageStyle: {
    height: RPH(30),
    resizeMode: 'contain',
  },
});
