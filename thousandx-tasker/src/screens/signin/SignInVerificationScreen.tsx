import React, { useCallback, useState } from 'react';
import {
    Dimensions,
    KeyboardAvoidingView,
    StyleSheet,
    View,
    Keyboard,
    Image,
} from 'react-native';
import { Button, Text } from '../../components/rneui';
import { Colors } from '../../utils/Colors';
import { ScrollView, TouchableOpacity } from '../../components/rneui';
import { useNav } from '../../navigation/RootNavigation';
import { useTranslation } from 'react-i18next';
import Form from '../../components/form';
import { useConnection } from '@sezenta/react-native-connection';
import { setValidationErrors } from '../../common/Utils.ts';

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

export const SignInVerificationScreen = () => {
    // const navigation = useNav();
    const { t } = useTranslation();
    const [form] = Form.useForm();
    const [loading, setLoading] = useState<boolean>(false);
    const connection = useConnection();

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

    return (
        <KeyboardAvoidingView className="flex-1 bg-primaryWhite">
            <ScrollView
                showsVerticalScrollIndicator={false}
                style={{
                    marginHorizontal: RPW(8),
                    marginTop: RPH(10),
                }}>
                <View className="my-8 items-center">
                    <Text className="text-xl font-semibold text-primaryBlack">
                        {t('Mobile Number Verification')}
                    </Text>
                </View>

                {/* Image */}
                <View className="my-5 items-center">
                    <Image
                        source={require('../../assets/app-images/verify-mobile.png')}
                        style={styles.imageStyle}
                    />

                    <Text className="mt-5 text-lg font-normal text-secondaryBlack">
                        {t('A 6 digit verification code has been sent to your mobile')}
                    </Text>
                </View>

                {/* Form */}
                <Form form={form}
                // onFinish={navigation.navigate('Verification',{phone: values.phone,})}
                >
                    <Form.Items
                        schema={[
                            {
                                id: 'otp',
                                type: 'number',
                                options: {
                                    rules: [
                                        {
                                            required: true,
                                            message: 'Verification code is required',
                                        },
                                        {
                                            len: 6,
                                            message: 'Verification code is only 6 digit number',
                                        },
                                    ],
                                },
                            },
                        ]}
                    />
                </Form>

                {/* Recover account */}
                <TouchableOpacity
                    className="mt-2 mb-6 flex-row justify-self-start"
                // onPress={() => navigation.navigate('RecoverAccount')}
                >
                    <Text className="text-lg font-semibold text-secondaryBlue">
                        {t('Resend verification code')}
                    </Text>
                </TouchableOpacity>
            </ScrollView>
            {/* Button */}
            <View className="mb-8">
                <Button
                    loading={loading}
                    title={t('Verify')}
                    buttonStyle={{
                        marginHorizontal: RPW(8),
                        backgroundColor: Colors.SecondaryBlue,
                    }}
                    onPress={() => {
                        // Keyboard.dismiss();
                        // form.submit();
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