import React, {useCallback, useState} from 'react';
import {Dimensions, KeyboardAvoidingView, View, Keyboard} from 'react-native';
import {Button, Text} from '../../components/rneui';
import {ScrollView} from '../../components/rneui';
import {Screen, useNav} from '../../navigation/RootNavigation';
import {useTranslation} from 'react-i18next';
import Form from '../../components/form';
import {useConnection, useUser} from '@sezenta/react-native-connection';
import {setValidationErrors} from '../../common/Utils.ts';
import {useMasterData} from '../../common/MasterData.tsx';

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
  const {role} = route.params;
  console.log(role);
  const navigation = useNav();
  const {t} = useTranslation();
  const [form] = Form.useForm();
  const [loading, setLoading] = useState<boolean>(false);
  const connection = useConnection();
  const {getMasterDataValue} = useMasterData();
  const user = useUser();
  console.log(user);

  // update tasker details
  const submit = useCallback(
    async (values: any) => {
      setLoading(true);
      const district = getMasterDataValue(values.district);
      const city = getMasterDataValue(values.city);
      try {
        await connection.patch(`tasker/${user._id}`, {
          firstName: values.first_name,
          lastName: values.last_name,
          district: district,
          homeTown: city,
          serviceType: role,
        });
        navigation.navigate('Tab');
      } catch (e) {
        if (!setValidationErrors(form, e)) {
          console.error('Error', e);
        }
      } finally {
        setLoading(false);
      }
    },
    [connection, form, getMasterDataValue, navigation, role, user._id],
  );

  return (
    <KeyboardAvoidingView className="flex-1 bg-primaryWhite">
      <ScrollView
        showsVerticalScrollIndicator={false}
        style={{
          marginHorizontal: RPW(8),
          marginTop: RPH(10),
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
          <Form.Items
            schema={[
              {
                id: 'first_name',
                type: 'string',
                name: t('First Name'),
                props: {
                  placeholder: t('Type name'),
                },
                options: {
                  rules: [
                    {
                      required: true,
                      message: t('First name is required'),
                    },
                  ],
                },
              },
              {
                id: 'last_name',
                type: 'string',
                name: t('Last Name'),
                props: {
                  placeholder: t('Type name'),
                },
                options: {
                  rules: [
                    {
                      required: true,
                      message: t('Last name is required'),
                    },
                  ],
                },
              },
              {
                id: 'district',
                name: t('Select District'),
                type: 'enum',
                props: {type: 'District'},
                options: {
                  rules: [{required: true, message: t('District is required')}],
                },
              },
              {
                id: 'city',
                name: t('Select City'),
                type: 'enum',
                props: {type: 'City'},
                options: {
                  rules: [{required: true, message: t('City is required')}],
                },
              },
            ]}
          />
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
