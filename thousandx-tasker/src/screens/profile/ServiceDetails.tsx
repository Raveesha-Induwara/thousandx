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
import {Text, Button, CheckBox} from '../../components/rneui';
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
      const district = getMasterDataValue(values.district);
      const city = getMasterDataValue(values.city);
      setLoading(true);
      try {
        const res = connection.patch(`client/${user.phone}`, {
          district: district,
          homeTown: city,
        });
        res.then(response => {
          console.log(response.data);
          navigation.navigate('Tab');
        });
      } catch (e) {
        console.log('Error ', e);
      } finally {
        setLoading(false);
      }
    },
    [connection, getMasterDataValue, navigation, user.phone],
  );

  return (
    <SafeAreaView className="flex-1">
      <StatusBar backgroundColor={Colors.PrimaryWhite} />
      <ScrollView
        showsVerticalScrollIndicator={false}
        style={{backgroundColor: Colors.PrimaryWhite}}>
        <View style={{marginHorizontal: RPW(8), marginVertical: RPH(10)}}>
          <View className="my-8 items-center">
            <Text className="text-2xl font-semibold text-primaryBlack">
              {t('Service Details')}
            </Text>
          </View>

          {/* Call drop down component */}
          <View className="flex-grow my-3">
            <Form form={form} onFinish={submit}>
              <Form.Items
                schema={[
                  {
                    id: 'district',
                    name: 'Main Service Category',
                    type: 'enum',
                    props: {type: 'District'},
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
                    id: 'city',
                    name: 'Sub Category',
                    type: 'enum',
                    props: {type: 'City'},
                    options: {
                      rules: [
                        {required: true, message: 'Sub Category is required'},
                      ],
                    },
                  },
                  {
                    id: 'regNumber',
                    type: 'string',
                    name: 'Business Registration Numer',
                    props: {placeholder: 'Business Registration Numer'},
                    options: {
                      rules: [
                        {
                          required: true,
                          message: 'Business Registration Numer is required',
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
                          required: true,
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
                className="my-1 text-lg font-semibold"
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
