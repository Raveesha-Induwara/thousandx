import {
  View,
  ScrollView,
  Dimensions,
  StatusBar,
  SafeAreaView,
} from 'react-native';
import React, {useCallback, useState} from 'react';
import {Colors} from '../../utils/Colors';
import {Screen, useNav} from '../../navigation/RootNavigation';
import {useTranslation} from 'react-i18next';
import {Button, CheckBox} from '../../components/rneui';
import {useConnection, useUser} from '@sezenta/react-native-connection';
import {useMasterData} from '../../common/MasterData.tsx';
import Form from '../../components/form';
import Icon from 'react-native-vector-icons/AntDesign';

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

export const ServiceDetailsScreen: Screen<'ServiceDetails'> = () => {
  const navigation = useNav();
  const {t} = useTranslation();
  const user = useUser();
  const [form] = Form.useForm();
  const connection = useConnection();
  const {getMasterDataValue} = useMasterData();
  const [loading, setLoading] = useState<boolean>(false);
  const [isChecked1, setIsChecked1] = useState<boolean>(false);
  const [isChecked2, setIsChecked2] = useState<boolean>(false);

  const handleCheck1 = () => {
    setIsChecked1(true);
    setIsChecked2(false);
  };

  const handleCheck2 = () => {
    setIsChecked1(false);
    setIsChecked2(true);
  };

  // Update the client district and city
  const submit = useCallback(
    async (values: any) => {
      const mainServiceType = getMasterDataValue(values.main_service_type);
      const subServiceType = getMasterDataValue(values.sub_service_type);
      setLoading(true);
      try {
        const res = connection.patch(`tasker/${user._id}`, {
          serviceCategory: mainServiceType,
          subServiceCategory: subServiceType,
        });
        res.then(response => {
          navigation.navigate('Tab');
          console.log(response.data);
        });
      } catch (e) {
        console.log('Error ', e);
      } finally {
        setLoading(false);
      }
    },
    [connection, getMasterDataValue, navigation, user._id],
  );

  return (
    <SafeAreaView className="flex-1">
      <StatusBar backgroundColor={Colors.PrimaryWhite} />
      <ScrollView
        showsVerticalScrollIndicator={false}
        style={{backgroundColor: Colors.PrimaryWhite}}>
        <View style={{marginHorizontal: RPW(6), marginVertical: RPH(4)}}>
          {/* Call drop down component */}
          <View className="flex-grow">
            <Form form={form} onFinish={submit}>
              <Form.Items
                schema={[
                  {
                    id: 'main_service_type',
                    name: 'Main Service Category',
                    type: 'enum',
                    props: {type: 'Main Service Category'},
                    options: {
                      rules: [
                        {
                          required: true,
                          message: 'Main Service Category is required',
                        },
                      ],
                    },
                  },
                  {
                    id: 'sub_service_type',
                    name: 'Sub Category',
                    type: 'enum',
                    props: {type: 'Sub Service Category'},
                    options: {
                      rules: [
                        {required: true, message: 'Sub Category is required'},
                      ],
                    },
                  },
                  {
                    id: 'regNumber',
                    type: 'string',
                    name: 'Business Registration Number',
                    props: {placeholder: 'Business Registration Number'},
                    options: {
                      rules: [
                        {
                          required: false,
                          message: 'Business Registration Number is required',
                        },
                      ],
                    },
                  },
                  {
                    id: 'location',
                    type: 'string',
                    name: 'Business Location',
                    props: {placeholder: 'Business Location'},
                    options: {
                      rules: [
                        {
                          required: false,
                          message: 'Business Location is required',
                        },
                      ],
                    },
                  },
                  {
                    id: 'price',
                    type: 'number',
                    name: 'Pricing Rate (Rs.)',
                    props: {placeholder: 'Pricing Rate'},
                    options: {
                      rules: [{required: false}],
                    },
                  },
                ]}
              />
            </Form>

            <View className="flex-row">
              <CheckBox
                checked={isChecked1}
                onPress={handleCheck1}
                title={t('Daily')}
                checkedIcon={
                  <Icon name="check" size={20} color={Colors.PrimaryBlue} />
                }
              />

              <CheckBox
                checked={isChecked2}
                onPress={handleCheck2}
                title={t('Hourly')}
                checkedIcon={
                  <Icon name="check" size={20} color={Colors.PrimaryBlue} />
                }
              />
            </View>
          </View>

          <View className="mt-5">
            <Button
              title={t('Continue')}
              loading={loading}
              secondary
              onPress={() => form.submit()}
            />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
