import {Keyboard, View, Dimensions, ScrollView} from 'react-native';
import React from 'react';
import {Screen, useNav} from '../../navigation/RootNavigation';
import {Button, Text} from '../../components/rneui';
import Form, {setValidationErrors} from '../../components/form';
import {useTranslation} from 'react-i18next';
import {useConnection} from '@sezenta/react-native-connection';
import {SafeAreaView} from 'react-native-safe-area-context';

export const EditFinancialDetailsScreen: Screen<'EditFinancialDetails'> = ({
  route,
}) => {
  const screenWidth = Dimensions.get('window').width;

  const RPW = (percentage: number) => {
    return (percentage / 100) * screenWidth;
  };
  const [form] = Form.useForm();
  const {t} = useTranslation();

  const submit = () => {};
  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScrollView
        keyboardShouldPersistTaps={'handled'}
        showsVerticalScrollIndicator={false}
        style={{marginHorizontal: RPW(2)}}
        className="flex-1 bg-white">
        <View className="content-center px-7">
          <Form form={form} onFinish={submit}>
            <Form.Items
              className="bg-primaryYellow"
              schema={[
                {
                  id: 'Fee',
                  type: 'string',
                  name: t('Hourly Rate / Flat Fee'),
                  props: {placeholder: t('Amount')},
                  options: {
                    rules: [
                      {required: true, message: t('Hourly rate is required')},
                    ],
                  },
                },
                {
                  id: 'minCharge',
                  type: 'string',
                  name: t('Minimum Charge'),
                  props: {placeholder: t('Amount')},
                  options: {
                    rules: [
                      {
                        required: true,
                        message: t('Minimum charge is required'),
                      },
                    ],
                  },
                },
                {
                  id: 'paymentMethod',
                  type: 'enum',
                  name: t('Payment Method'),
                  props: {placeholder: t('Email address')},
                },
              ]}
            />
          </Form>
        </View>

        {/* Button */}
        <View className="mb-8" style={{marginHorizontal: RPW(8)}}>
          <Button
            title={t('Save changes')}
            secondary
            onPress={() => {
              Keyboard.dismiss();
              form.submit();
            }}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
