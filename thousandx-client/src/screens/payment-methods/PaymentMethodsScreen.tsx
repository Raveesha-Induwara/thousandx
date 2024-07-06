import {Screen, useNav} from '../../navigation/RootNavigation';
import {
  Dimensions,
  StatusBar,
  StyleSheet,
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
const screenHeight = Dimensions.get('window').height;

// RPW and RPH are functions to set responsive width and height
const RPW = (percentage: number) => {
  return (percentage / 100) * screenWidth;
};
const RPH = (percentage: number) => {
  return (percentage / 100) * screenHeight;
};

export const PaymentMethodScreen: Screen<'PaymentMethod'> = ({route}) => {
  const {taskerID} = route.params;
  const navigation = useNav();
  const {t} = useTranslation();
  const [selectedRadio, setSelectedRadio] = useState(0);
  const [showSelectedOptionView, setShowSelectedOptionView] = useState(false);
  const [selectedPaymentMethodInfo, setSelectedPaymentMethodInfo] = useState(
    'Credit card/Debit card',
  );
  const paymentMethodInfo = [t('Credit card/Debit card'), t('Cash Payment')];
  const [loading, setLoading] = useState<boolean>(false);
  const toggleView = () => {
    setShowSelectedOptionView(!showSelectedOptionView);
  };

  const submit = useCallback(async () => {
    try {
      //console.log('payment method ', selectedPaymentMethodInfo);
      navigation.navigate('Scheduling', {
        taskerID: taskerID,
        paymentMethod: selectedPaymentMethodInfo,
      });
    } catch (error) {
      console.log(error);
    }
  }, [selectedPaymentMethodInfo, navigation, taskerID]);

  return (
    <View className="flex-1 bg-white">
      <StatusBar
        backgroundColor={Colors.PrimaryWhite}
        barStyle={'dark-content'}
      />
      <View className="pb-5" style={{marginHorizontal: RPW(6)}}>
        <View>
          <View className="flex-row items-center my-10 space-x-5">
            <Text className="text-base font-semibold text-primaryGrey">
              {t('Choose payment method')}
            </Text>
          </View>

          <View>
            {/* Mapping through data to render radio buttons */}
            {paymentMethodInfo.map((item, index) => (
              <TouchableOpacity
                className={classNames('px-3 mb-8 border border-primaryGrey', {
                  'border-secondaryBlue': selectedRadio === index,
                })}
                key={index}
                onPress={() => {
                  setSelectedRadio(index);
                  setSelectedPaymentMethodInfo(paymentMethodInfo[index]); // select the payment method
                  toggleView();
                }}>
                <View className="flex flex-row items-center justify-between my-3">
                  <View className="flex-row space-x-4 ">
                    {/* Radio button view */}
                    <View
                      className={classNames(
                        'w-6 h-6 border-2 border-primaryGrey rounded-full items-center justify-center',
                        {'border-secondaryBlue': selectedRadio === index},
                      )}>
                      <View
                        className={classNames('w-4 h-4 rounded-full', {
                          'bg-secondaryBlue': selectedRadio === index,
                        })}
                      />
                    </View>
                    <Text
                      className={classNames('text-base text-primaryGrey', {
                        'text-secondaryBlue': selectedRadio === index,
                      })}>
                      {item}
                    </Text>
                  </View>

                  <Icon
                    name={index === 0 ? 'credit-card' : 'sack-dollar'}
                    size={25}
                    color={
                      selectedRadio === index
                        ? Colors.SecondaryBlue
                        : Colors.PrimaryGrey
                    }
                  />
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>
        {/* Button Container*/}
        <View className="absolute flex-1 w-full" style={styles.ButtonContainer}>
          {/* Reset button */}
          <View className="">
            <Button
              loading={loading}
              title={t('Confirm')}
              secondary
              onPress={() => {
                submit();
                setLoading(false);
              }}
            />
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  ButtonContainer: {
    height: RPH(10),
    marginTop: RPH(82),
  },
});
