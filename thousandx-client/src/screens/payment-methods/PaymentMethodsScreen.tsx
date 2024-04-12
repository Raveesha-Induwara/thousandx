import {Screen, useNav} from '../../navigation/RootNavigation';
import {Dimensions, StatusBar, TouchableOpacity, View} from 'react-native';
import {Text, Button} from '../../components/rneui';
import React, {useState} from 'react';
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
    method: 'Credit card / Debit card',
  },
  {
    id: 2,
    method: 'Cash Payment',
  },
];

export const PaymentMethodScreen: Screen<'PaymentMethod'> = () => {
  const navigation = useNav();
  const {t} = useTranslation();
  const [selectedRadio, setSelectedRadio] = useState(paymentMethodInfo[0].id);
  const [showSelectedOptionView, setShowSelectedOptionView] = useState(false);

  const toggleView = () => {
    setShowSelectedOptionView(!showSelectedOptionView);
  };

  // Button handler method
  const submit = () => {
    return selectedRadio === 1
      ? navigation.navigate('Review')
      : navigation.navigate('CompletedOrder');
  };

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
            <Text className="text-lg font-normal">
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
                  toggleView();
                }}>
                <View className="flex flex-row my-3 justify-between items-center">
                  <View className="flex-row space-x-4 ">
                    {/* Radio button view */}
                    <View className="w-6 h-6 border-2 rounded-full items-center justify-center">
                      <View
                        className={classNames('w-4 h-4 rounded-full', {
                          'bg-primaryBlue': selectedRadio === item.id,
                        })}
                      />
                    </View>

                    <Text className="text-base text-primaryGrey">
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
            title={t('Continue')}
            onPress={() => {
              submit();
            }}
            secondary
          />
        </View>
      </View>
    </View>
  );
};
