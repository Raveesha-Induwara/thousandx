import React, {useCallback, useState} from 'react';
import {Dimensions, KeyboardAvoidingView, View, Keyboard} from 'react-native';
import {Button, Text} from '../../components/rneui';
import {ScrollView} from '../../components/rneui';
import {Screen, useNav} from '../../navigation/RootNavigation';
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

export const SignUpFormScreen: Screen<'SignUpForm'> = ({route}) => {
  const {role, phone} = route.params;
  const navigation = useNav();
  const {t} = useTranslation();
  const [form] = Form.useForm();
  const connection = useConnection();
  const [loading, setLoading] = useState<boolean>(false);

  // update tasker details
  const submit = useCallback(
    async (values: any) => {
      setLoading(true);
      try {
        const resp = await connection.post('auth/tasker/create', {phone});
        const {tokens} = resp.data;
        await connection.login(tokens.accessToken, tokens.refreshToken);
        values.role = role;
        // console.log(values);
        navigation.navigate('SignUpComplete', {details: values});
      } catch (e: any) {
        if (!setValidationErrors(form, e)) {
          console.error('Error', e);
        }
      } finally {
        setLoading(false);
      }
    },
    [connection, form, navigation, phone, role],
  );

  const schema =
    role === 'business'
      ? [
          // schema for business tasker
          {
            id: 'name',
            type: 'string',
            name: t('Business Name'),
            props: {placeholder: t('Business Name')},
            options: {
              rules: [
                {
                  required: true,
                  message: t('Business Name is required'),
                },
              ],
            },
          },
          {
            id: 'regNumber',
            type: 'string',
            name: t('Business Registration Numer'),
            props: {placeholder: t('Business Registration Numer')},
            options: {
              rules: [
                {
                  required: true,
                  message: t('Business Registration Number is required'),
                },
              ],
            },
          },
          // {
          //   id: 'email',
          //   type: 'email',
          //   name: t('Email'),
          //   props: {placeholder: t('Email')},
          //   options: {
          //     rules: [{required: true, message: t('Email is required')}],
          //   },
          // },
          {
            id: 'district',
            name: t('District'),
            type: 'enum',
            props: {type: 'District'},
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
            id: 'city',
            name: t('City'),
            type: 'enum',
            props: (value: any) => {
              return {
                type: 'City',
                filter: (v: any) => {
                  return v.district === value.district;
                },
              };
            },
            options: {
              rules: [
                {
                  required: true,
                  message: t('City is required'),
                },
              ],
            },
          },
          {
            id: 'main_category',
            name: t('Main Service Category'),
            type: 'enum',
            props: {type: 'Main Service Category'},
            options: {
              rules: [
                {
                  required: true,
                  message: t('Main Service Category is required'),
                },
              ],
            },
          },
          {
            id: 'sub_category',
            name: t('Sub Category'),
            type: 'enum',
            props: (value: any) => {
              return {
                type: 'Sub Service Category',
                filter: (v: any) => {
                  return v.service_category === value.service_category;
                },
              };
            },
            options: {
              rules: [
                {
                  required: true,
                  message: t('Sub Category is required'),
                },
              ],
            },
          },
          // {
          //   id: 'serviceCharge',
          //   type: 'number',
          //   name: t('Service Charge (Rs.)'),
          //   props: {placeholder: t('Service Charge')},
          //   options: {
          //     rules: [{required: false}],
          //   },
          // },
        ]
      : // schema for individual tasker
        [
          {
            id: 'first_name',
            type: 'string',
            name: t('First Name'),
            props: {placeholder: t('First Name')},
            options: {
              rules: [
                {
                  required: true,
                  message: t('First Name is required'),
                },
              ],
            },
          },
          {
            id: 'last_name',
            type: 'string',
            name: t('Last Name'),
            props: {placeholder: t('Last Name')},
            options: {
              rules: [
                {
                  required: true,
                  message: t('Last Name is required'),
                },
              ],
            },
          },
          {
            id: 'district',
            name: t('District'),
            type: 'enum',
            props: {type: 'District'},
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
            id: 'city',
            name: t('City'),
            type: 'enum',
            props: (value: any) => {
              return {
                type: 'City',
                filter: (v: any) => {
                  return v.district === value.district;
                },
              };
            },
            options: {
              rules: [
                {
                  required: true,
                  message: t('City is required'),
                },
              ],
            },
          },
          {
            id: 'main_category',
            name: t('Main Service Category'),
            type: 'enum',
            props: {type: 'Main Service Category'},
            options: {
              rules: [
                {
                  required: true,
                  message: t('Main Service Category is required'),
                },
              ],
            },
          },
          {
            id: 'sub_category',
            name: t('Sub Category'),
            type: 'enum',
            props: (value: any) => {
              return {
                type: 'Sub Service Category',
                filter: (v: any) => {
                  return v.service_category === value.service_category;
                },
              };
            },
            options: {
              rules: [
                {
                  required: true,
                  message: t('Sub Category is required'),
                },
              ],
            },
          },
        ];

  return (
    <KeyboardAvoidingView className="flex-1 bg-primaryWhite">
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{paddingBottom: RPH(20)}}
        style={{
          marginHorizontal: RPW(8),
          marginTop: RPH(5),
        }}>
        <View className="items-center my-8">
          <Text className="text-2xl font-semibold text-primaryBlack">
            {t('Get Started Already')}!
          </Text>
          <Text className="mt-3 text-lg font-semibold text-secondaryBlack">
            {t('Create an Account in seconds')}
          </Text>
        </View>

        {/* Form */}
        <Form form={form} onFinish={submit}>
          <Form.Items schema={schema} />
        </Form>
      </ScrollView>

      {/* Button */}
      <View className="mx-6 mb-8">
        <Button
          loading={loading}
          title={t('SignUp')}
          secondary
          onPress={() => {
            Keyboard.dismiss();
            form.submit();
          }}
        />
      </View>
    </KeyboardAvoidingView>
  );
};
