import {Screen, useNav} from '../../navigation/RootNavigation';
import {
  Dimensions,
  StatusBar,
  TouchableOpacity,
  View,
} from 'react-native';
import {Text, Button} from '../../components/rneui';
import React, {useCallback, useState} from 'react';
import {useTranslation} from 'react-i18next';
import {Colors} from '../../utils/Colors';
import Icon from 'react-native-vector-icons/FontAwesome6';
import classNames from 'classnames';

// Get screen dimension
const screenWidth = Dimensions.get('window').width;
// RPW is a function to set responsive width and height
const RPW = (percentage: number) => {
  return (percentage / 100) * screenWidth;
};

const paymentMethodInfo = [
  {
    id: 1,
    method: 'Credit card/Debit card',
  },
  {
    id: 2,
    method: 'Cash Payment',
  },
];

export const PaymentMethodScreen: Screen<'PaymentMethod'> = ({route}) => {
  const {taskerID, date, time, description, address} = route.params;
  const navigation = useNav();
  const {t} = useTranslation();
  const [loading, setLoading] = useState<boolean>(false);
  const [selectedRadio, setSelectedRadio] = useState(paymentMethodInfo[0].id);
  const [selectedPaymentMethodInfo, setSelectedPaymentMethodInfo] = useState( paymentMethodInfo[0]); //to handle selecting the payment method
  const [showSelectedOptionView, setShowSelectedOptionView] = useState(false);

  const toggleView = () => {
    setShowSelectedOptionView(!showSelectedOptionView);
  };

  const submit = useCallback(async () => {
    try {
      console.log('selectedPaymentMethodInfo', selectedPaymentMethodInfo);
      navigation.navigate('Scheduling', {
        taskerID: taskerID,
        date: date,
        time: time,
        description: description,
        paymentMethod: selectedPaymentMethodInfo.method,
      });
    } catch (error) {
      console.log(error);
    }
  }, [taskerID, date, time, description, selectedPaymentMethodInfo]);

  return (
    <View className="flex-1 bg-white">
      <StatusBar
        backgroundColor={Colors.PrimaryWhite}
        barStyle={'dark-content'}
      />
      <View className="pb-5" style={{marginHorizontal: RPW(6)}}>
        <View>
          <View className="my-10 flex-row space-x-5 items-center">
            {/* <Icon
              name="money-check-dollar"
              size={25}
              color={Colors.PrimaryBlack}
            /> */}
            <Text className="text-base font-semibold text-primaryGrey">
              {t('Choose payment method')}
            </Text>
          </View>

          <View>
            {/* Mapping through data to render radio buttons */}
            {paymentMethodInfo.map(item => (
              <TouchableOpacity
                className={classNames('px-3 mb-8 border border-primaryGrey', {
                  'border-secondaryBlue': selectedRadio === item.id,
                })}
                key={item.id}
                onPress={() => {
                  setSelectedRadio(item.id);
                  setSelectedPaymentMethodInfo(paymentMethodInfo[item.id - 1]);// select the payment method
                  toggleView();
                }}>
                <View className="flex flex-row my-3 justify-between items-center">
                  <View className="flex-row space-x-4 ">
                    {/* Radio button view */}
                    <View
                      className={classNames(
                        'w-6 h-6 border-2 border-primaryGrey rounded-full items-center justify-center',
                        {'border-secondaryBlue': selectedRadio === item.id},
                      )}>
                      <View
                        className={classNames('w-4 h-4 rounded-full', {
                          'bg-secondaryBlue': selectedRadio === item.id,
                        })}
                      />
                    </View>
                    <Text
                      className={classNames('text-base text-primaryGrey', {
                        'text-secondaryBlue': selectedRadio === item.id,
                      })}>
                      {item.method}
                    </Text>
                  </View>

                  <Icon
                    name={item.id === 1 ? 'credit-card' : 'sack-dollar'}
                    size={25}
                    color={
                      selectedRadio === item.id
                        ? Colors.SecondaryBlue
                        : Colors.PrimaryGrey
                    }
                  />
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Button */}
        <View className="mt-10">
          <Button
            title={t('Confirm')}
            loading={loading}
            secondary
            // onPress={() => {
            //   submit();
            //   console.log(selectedRadio);
            // }}
            onPress={() => {
              navigation.navigate('Payment', route.params.taskerID, route.params.orderID)
            }}
          />
        </View>
      </View>
    </View>
  );
};