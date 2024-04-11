import React, {useCallback, useState} from 'react';
import {
  View,
  Alert,
  ScrollView,
  KeyboardAvoidingView,
  Keyboard,
  Dimensions,
} from 'react-native';
import axios from 'axios';
import Header from '../../components/header/HeaderJiyath'
import {useNavigation} from '@react-navigation/native';
import {useTranslation} from 'react-i18next';
import Form, {setValidationErrors} from '../../components/form';
import {Button} from '@rneui/themed';
import {useConnection} from '@sezenta/react-native-connection';
import {Colors} from '../../utils/Colors';

const AddServiceRequiredAddressScreen = () => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState<boolean>(false);
  const connection = useConnection();
  const navigation = useNavigation();
  const {t} = useTranslation();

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
  const submit = useCallback(
    async (values: any) => {
      setLoading(true);
      try {
        await connection.put('', values); //update the route path
        navigation.goBack();
      } catch (e) {
        if (!setValidationErrors(form, e)) {
          console.error('Error', e);
          Alert.alert('Not Submit');
        }
      } finally {
        setLoading(false);
      }
    },
    [connection, form, navigation],
  );

  return (
    <KeyboardAvoidingView className="flex-grow bg-white">
      {/*Edit page Header added */}
      <Header
        title={t('Add Address')}
        onPress={() => {
          // Navigating to EditProfileScreen
          navigation.goBack();
        }}
      />
      <ScrollView
        keyboardShouldPersistTaps={'handled'}
        className="flex-1 bg-white"
        style={{marginHorizontal: RPW(4), marginVertical: RPH(8)}}>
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
                  id: 'Lane 01',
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
                  id: 'Lane 02',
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
                  id: 'Town',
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
      <View className="flex-0.2 bg-white pt-3 px-12 ">
        {/* Save Changes Button */}
        <Button
          loading={loading}
          buttonStyle={{
            backgroundColor: Colors.PrimaryBlue,
            borderColor: 'transparent',
            borderRadius: 80,
          }}
          title={t('Submit')}
          onPress={() => {
            Keyboard.dismiss();
            form.submit();
          }}
        />
      </View>
    </KeyboardAvoidingView>
  );
};

export default AddServiceRequiredAddressScreen;
