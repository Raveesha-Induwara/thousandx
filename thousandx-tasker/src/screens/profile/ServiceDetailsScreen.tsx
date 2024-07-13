import {
  View,
  ScrollView,
  Dimensions,
  StatusBar,
  SafeAreaView,
  ActivityIndicator,
  Text,
} from 'react-native';
import React, {useCallback, useEffect, useState} from 'react';
import {Colors} from '../../utils/Colors';
import {Screen, useNav} from '../../navigation/RootNavigation';
import {useTranslation} from 'react-i18next';
import {Button, CheckBox, Input} from '../../components/rneui';
import {useConnection, useUser} from '@sezenta/react-native-connection';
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
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [loading, setLoading] = useState<boolean>(false);
  const [isDaily, setIsDaily] = useState<boolean>(false);
  const [isHourly, setIsHourly] = useState<boolean>(false);
  const [description, setDescription] = useState<string>('');
  const [serviceDetails, setServiceDetails] = useState({
    serviceCategory: '',
    subServiceCategory: '',
    serviceCharge: '',
  });

  const handleCheck1 = () => {
    setIsDaily(true);
    setIsHourly(false);
  };

  const handleCheck2 = () => {
    setIsDaily(false);
    setIsHourly(true);
  };

  // Get service details from db if available
  useEffect(() => {
    try {
      const res = connection.get(`tasker/service_details/${user._id}`);
      res.then(response => {
        setServiceDetails(response.data);
        setDescription(response.data.description);
        serviceDetails.serviceCharge.includes('Daily')
          ? setIsDaily(true)
          : setIsHourly(true);
        setIsLoading(false);
      });
    } catch (e) {
      console.log(e);
    }
  }, [connection, serviceDetails.serviceCharge, user._id]);

  // Update the client district and city
  const submit = useCallback(
    async (values: any) => {
      setLoading(true);
      const price = isDaily
        ? values.serviceCharge + ' Daily'
        : values.serviceCharge + ' Hourly';
      try {
        const res = connection.patch(`tasker/${user._id}`, {
          serviceCategory: values.mainCategory,
          subServiceCategory: values.subCategory,
          serviceCharge: price,
          description: description,
        });
        res.then(() => {
          navigation.navigate('Tab');
        });
      } catch (e) {
        console.log('Error ', e);
      } finally {
        setLoading(false);
      }
    },
    [connection, description, isDaily, navigation, user._id],
  );

  // Render loading indicator while initial data is loading
  if (isLoading) {
    return (
      <View className="items-center justify-center flex-1 bg-white">
        <ActivityIndicator size="large" color={Colors.PrimaryBlue} />
        <Text className="mt-2 text-primaryBlue">{t('Loading...')}</Text>
      </View>
    );
  }
  return (
    <SafeAreaView className="flex-1">
      <StatusBar backgroundColor={Colors.PrimaryWhite} />
      <ScrollView
        showsVerticalScrollIndicator={false}
        style={{backgroundColor: Colors.PrimaryWhite}}>
        <View style={{marginHorizontal: RPW(8), marginVertical: RPH(3)}}>
          {/* Service Description  */}
          <View>
            <Text className="text-base font-medium text-primaryBlack">
              {t('Service Description')}
            </Text>
            <Input
              placeholder={t('Enter your job details')}
              value={description}
              onChangeText={setDescription}
              multiline={true}
            />
          </View>

          {/* Form */}
          <View className="flex-grow my-3">
            <Form
              form={form}
              initialValues={{
                mainCategory: serviceDetails.serviceCategory,
                subCategory: serviceDetails.subServiceCategory,
                serviceCharge: serviceDetails.serviceCharge?.split(' ')[0],
              }}
              onFinish={submit}>
              <Form.Items
                schema={[
                  {
                    id: 'mainCategory',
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
                    id: 'subCategory',
                    name: t('Sub Category'),
                    type: 'enum',
                    props: (value: any) => {
                      return {
                        type: 'Sub Service Category',
                        filter: (v: any) => {
                          return v.service_category === value.mainCategory;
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
                  {
                    id: 'serviceCharge',
                    type: 'number',
                    name: t('Service Charge (Rs.)'),
                    props: {placeholder: t('Service Charge')},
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
                checked={isDaily}
                onPress={handleCheck1}
                title={t('Daily')}
                checkedIcon={
                  <Icon name="check" size={20} color={Colors.PrimaryBlue} />
                }
              />

              <CheckBox
                checked={isHourly}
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
