import React, {useCallback, useState} from 'react';
import {
  View,
  ScrollView,
  KeyboardAvoidingView,
  Keyboard,
  Dimensions,
} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {useTranslation} from 'react-i18next';
import Form, {setValidationErrors} from '../../components/form';
import {Button} from '@rneui/themed';
import {useConnection, useUser} from '@sezenta/react-native-connection';
import {Colors} from '../../utils/Colors';
import {Header} from '../../components/HeaderNav';

// Get screen dimension
const screenWidth = Dimensions.get('window').width;

// RPW and RPH are functions to set responsive width and height
const RPW = (percentage: number) => {
  return (percentage / 100) * screenWidth;
};

export const AddressFormScreen = () => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState<boolean>(false);
  const connection = useConnection();
  const user = useUser();
  const navigation = useNavigation();
  const {t} = useTranslation();

  // Update the user address
  const submit = useCallback(
    async (values: any) => {
      const address =
        values.name +
        ' ' +
        values.lane_1 +
        ' ' +
        values.lane_2 +
        ' ' +
        values.town;
      setLoading(true);
      try {
        await connection.patch(`client/address/${user.phone}`, {
          address: address,
        });
        navigation.goBack();
      } catch (e) {
        if (!setValidationErrors(form, e)) {
          console.error('Error', e);
        }
      } finally {
        setLoading(false);
      }
    },
    [connection, form, navigation, user.phone],
  );

  return (
    <KeyboardAvoidingView className="flex-grow bg-primaryWhite">
      {/* Header component */}
      <View className="mt-5">
        <Header title={t('Add Address')} />
      </View>
      <ScrollView
        keyboardShouldPersistTaps={'handled'}
        showsVerticalScrollIndicator={false}
        className="flex-1 bg-primaryWhite"
        style={{marginHorizontal: RPW(2)}}>
        {/* User input fields */}

        <View className="flex-1  content-center px-7">
          <Form form={form} onFinish={submit}>
            <Form.Items
              className="bg-primaryYellow"
              schema={[
                {
                  id: 'name',
                  type: 'string',
                  name: t('House Number/Name'),
                  props: {placeholder: t('House Number or Name')},
                  options: {
                    rules: [
                      {required: true, message: t('House No/Name is required')},
                    ],
                  },
                },
                {
                  id: 'lane_1',
                  type: 'string',
                  name: t('Lane 01'),
                  props: {placeholder: t('Lane 01')},
                  options: {
                    rules: [
                      {required: true, message: t('Lane 01 is required')},
                    ],
                  },
                },
                {
                  id: 'lane_2',
                  type: 'string',
                  name: t('Lane 02'),
                  props: {placeholder: t('Lane 01')},
                  options: {
                    rules: [
                      {required: false, message: t('Lane 02 is required')},
                    ],
                  },
                },
                {
                  id: 'town',
                  type: 'string',
                  name: t('Town'),
                  props: {placeholder: t('Town')},
                  options: {
                    rules: [{required: true, message: t('Town is required')}],
                  },
                },
              ]}
            />
          </Form>
        </View>
      </ScrollView>

      {/* Button */}
      <View className="mb-8">
        <Button
          loading={loading}
          title={t('Submit')}
          buttonStyle={{
            backgroundColor: Colors.SecondaryBlue,
            marginHorizontal: RPW(8),
          }}
          onPress={() => {
            Keyboard.dismiss();
            form.submit();
          }}
        />
      </View>
    </KeyboardAvoidingView>
  );
};
