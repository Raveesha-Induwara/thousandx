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

export const MobileNumberScreen = () => {
    const navigation = useNav();
    const { t } = useTranslation();
    const [form] = Form.useForm();
    const [loading, setLoading] = useState<boolean>(false);
    // const connection = useConnection();
    const [isMobileNumberEntered, setIsMobileNumberEntered] = useState<boolean>(false);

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
                        {t('Mobile Num Verification')}
                    </Text>
                </View>

                {/* taking mobile no. */}
                {/* Form */}
                <Form>
                    <Form.Items
                        schema={[
                            {
                                id: 'phone',
                                type: 'phone',
                                name: t('Mobile number'),
                                props: {
                                    placeholder: t('Mobile number'),
                                    defaultCountry: 'LK',
                                },
                                options: {
                                    rules: [
                                        {
                                            required: true,
                                            message: t('Mobile number is required'),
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

                {/* Button */}
                <View className="mb-8 ">
                    <Button
                        title={t('Continue')}
                        buttonStyle={{
                            marginHorizontal: RPW(8),
                            backgroundColor: Colors.SecondaryBlue,
                        }}
                        onPress={() => {
                          // enable verification
                          // Keyboard.dismiss();
                          // form.submit();

                        }}/>
                </View>

                {/* Verification */}
                <View className="my-8 items-center">
                    <Text className="text-lg font-normal text-primaryBlack">
                        {t('A Verification Code Has Been Send To Your Mobile Number')}
                    </Text>
                </View>
                {/* Form */}
                <Form>
                    <Form.Items
                        schema={[
                            {
                                id: 'otp',
                                type: 'number',
                                name: t('Enter OTP'),
                                props: {
                                    placeholder: t('Enter OTP'),
                                },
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
                
                <View className="mt-2 mb-6 flex-row justify-self-start">
                <TouchableOpacity>
                    <Text className="text-lg font-semibold text-secondaryBlue">
                        {t('Resend ')}
                    </Text>
                </TouchableOpacity>
                <Text className="text-sm font-normal text-primaryBlack">verification code</Text>
                </View>

                {/* Button */}
                <View className="mb-8 ">
                    <Button
                        title={t('Verify')}
                        buttonStyle={{
                            marginHorizontal: RPW(8),
                            backgroundColor: Colors.SecondaryBlue,
                        }}
                        onPress={() => {
                          // Keyboard.dismiss();
                          // form.submit();

                        }}/>
                </View>

            </ScrollView>
        </KeyboardAvoidingView>
    );
};

const styles = StyleSheet.create({
    imageStyle: {
        height: RPH(30),
        resizeMode: 'contain',
    },
});
