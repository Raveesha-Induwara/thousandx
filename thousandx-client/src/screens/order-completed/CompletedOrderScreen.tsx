import {Screen, useNav} from '../../navigation/RootNavigation';
import {Dimensions, View, StatusBar} from 'react-native';
import {Button, Text} from '../../components/rneui';
import React from 'react';
import {useTranslation} from 'react-i18next';
import Icon from 'react-native-vector-icons/FontAwesome6';
import {Colors} from '../../utils/Colors';

// Get screen dimension
const screenWidth = Dimensions.get('window').width;
const screenHeight = Dimensions.get('window').height;

// RPH and RPW are functions to set responsive width and height
const RPW = (percentage: number) => {
  return (percentage / 100) * screenWidth;
};

const RPH = (percentage: number) => {
  return (percentage / 100) * screenHeight;
};

export const CompletedOrderScreen: Screen<'CompletedOrder'> = ({}) => {
  const navigation = useNav();
  const {t} = useTranslation(); // Translation function

  //api call for order details
  // useEffect(() => {
  //   axios
  //     .get('http://10.0.2.2:4000/dev/api/v1/completedOrder/1')
  //     .then(res => {
  //       //console.log(res.data);
  //       setCompletedOrderDetails(res.data);
  //       // setLoading(false);
  //     })
  //     .catch(err => {
  //       console.log(err);
  //     });
  //   //console.log(completedOrderDetails);
  // }, []);

  //api call for price details
  // useEffect(() => {
  //   axios
  //     .get('http://10.0.2.2:4000/dev/api/v1/booking/invoice/invoiceId')
  //     .then(res => {
  //       //console.log(res.data);
  //       setPriceDetails(res.data);
  //       // setLoading(false);
  //     })
  //     .catch(err => {
  //       console.log(err);
  //     });
  //   console.log(priceDetails);
  //   console.log(priceDetails.bookingID);
  // }, []);

  return (
    <View className="flex-1 bg-white">
      <StatusBar
        backgroundColor={Colors.PrimaryWhite}
        barStyle={'dark-content'}
      />
      <View
        className="flex-grow"
        style={{marginHorizontal: RPW(6), marginVertical: RPH(20)}}>
        {/* Order details */}
        <View>
          <View className="pb-8 flex-row justify-center">
            <Icon name="circle-check" size={175} color={Colors.SecondaryBlue} />
          </View>

          <View className="flex-row justify-center">
            <Text className="text-lg font-semibold">
              {t('Booked and Done!')}
            </Text>
          </View>
          <View className="mb-5 flex-row justify-center">
            <Text className="my-3 text-primaryBlue">{t('Order Id : ')}</Text>
          </View>
        </View>

        {/* Apply button */}
        <Button
          title={t('Done')}
          secondary
          onPress={() => {
            navigation.navigate('Tab');
          }}
        />
      </View>
    </View>
  );
};
