import {Screen, useNav} from '../../navigation/RootNavigation';
import {
  Dimensions,
  ScrollView,
  StatusBar,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import {KeyboardAvoidingView, Text, Button} from '../../components/rneui';
import React, {useState} from 'react';
import {useTranslation} from 'react-i18next';
import {Colors} from '../../utils/Colors';
import Icon from 'react-native-vector-icons/FontAwesome6';
import {paymentMethodInfo} from '../../data/PaymentMethods';

export const PaymentMethodScreen: Screen<'PaymentMethod'> = ({route}) => {
  const navigation = useNav(); // Navigation instance
  const {t} = useTranslation(); // Translation function
  const [selectedRadio, setSelectedRadio] = useState(paymentMethodInfo[0].id);
  const [showSelectedOptionView, setShowSelectedOptionView] = useState(false);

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

  // Navigate to PaymentMethodScreen
  const gotoCompletedOrderScreen = () => {
    navigation.navigate('CompletedOrder');
  };

  const gotoCardDetailsScreen = () => {
    navigation.navigate('Review');
  };

  const toggleView = () => {
    setShowSelectedOptionView(!showSelectedOptionView);
  };
  console.log(selectedRadio);
  return (
    <KeyboardAvoidingView>
      <StatusBar
        backgroundColor={Colors.PrimaryWhite}
        barStyle={'dark-content'}
      />
      <ScrollView
        keyboardShouldPersistTaps={'handled'}
        className="bg-white h-screen">
        <View className="pb-5 pt-0" style={{marginHorizontal: RPW(6)}}>
          <View style={{marginHorizontal: RPW(6)}}>
            <View className="my-10 flex flex-row space-x-5">
              <Icon
                name="money-check-dollar"
                size={25}
                color={Colors.PrimaryBlack}></Icon>
              <Text className="text-lg font-semibold">
                Choose payment method
              </Text>
            </View>

            <View>
              {/* Mapping through data to render radio buttons */}
              {paymentMethodInfo.map(item => (
                <TouchableOpacity
                  key={item.id}
                  onPress={() => {
                    setSelectedRadio(item.id);
                    toggleView();
                  }}
                  style={[
                    styles.touchable,
                    selectedRadio === item.id && styles.selected,
                  ]}>
                  <View className="flex flex-row justify-between ">
                    <View className="flex flex-row justify-start space-x-4 my-5 ">
                      {/* Radio button view */}
                      <View style={styles.radio}>
                        {/* Conditional rendering of radio button background */}
                        {selectedRadio === item.id ? (
                          <View style={styles.selectedRadio}>
                            <View style={styles.radioBg}></View>
                          </View>
                        ) : null}
                      </View>

                      <View>
                        <Text
                          className=" text-primaryGrey"
                          style={selectedRadio === item.id && styles.text}>
                          {item.method}
                        </Text>
                      </View>
                    </View>
                    <View className="flex flex-col align-middle my-5 pr-3">
                      <Icon
                        name={item.id === 1 ? 'credit-card' : 'sack-dollar'}
                        size={25}
                        color={
                          selectedRadio === item.id
                            ? Colors.SecondaryBlue
                            : Colors.PrimaryGrey
                        }></Icon>
                    </View>
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {selectedRadio === 1 ? (
            <View className=" flex flex-row justify-center pt-20 pb-20 pl-12">
              {/* <Button
              buttonStyle={[
                {
                  height: 50,
                  width: 300,
                  marginRight: 50,
                  borderRadius:0,
                  backgroundColor: Colors.SecondaryBlue,
                  marginVertical: RPH(6),
                },
              ]}
              onPress={gotoCardDetailsScreen}>
              Confirm & Continue
            </Button> */}
              <Button
                buttonStyle={[
                  {
                    height: 50,
                    width: 300,
                    marginRight: 50,
                    borderRadius: 0,
                    marginVertical: RPH(6),
                  },
                ]}
                title={'Confirm & Continue'}
                onPress={gotoCardDetailsScreen}
                secondary
                secondaryTextColor="white"
              />
            </View>
          ) : (
            <View className=" flex flex-row justify-center pt-20 pb-20 pl-12">
              <Button
                buttonStyle={[
                  {
                    height: 50,
                    width: 300,
                    marginRight: 50,
                    borderRadius: 0,
                    marginVertical: RPH(6),
                  },
                ]}
                title={'Confirm Booking'}
                onPress={gotoCompletedOrderScreen}
                secondary
                secondaryTextColor="white"
              />
            </View>
          )}
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  radio: {
    width: 24,
    height: 24,
    borderWidth: 2,
    borderColor: Colors.PrimaryBlack, // Using PrimaryBlue color from Colors
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  selectedRadio: {
    width: 24,
    height: 24,
    borderWidth: 2,
    borderColor: Colors.SecondaryBlue, // Using PrimaryBlue color from Colors
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  radioBg: {
    backgroundColor: Colors.SecondaryBlue, // Using PrimaryBlue color from Colors
    width: 14,
    height: 14,
    borderRadius: 20,
  },

  touchable: {
    paddingLeft: 10,
    marginBottom: 50,
    borderRadius: 0,
    borderWidth: 2,
    borderBlockColor: Colors.PrimaryGrey,
    backgroundColor: Colors.PrimaryWhite,
    color: Colors.PrimaryWhite,
  },
  selected: {
    borderWidth: 2,
    borderColor: Colors.SecondaryBlue,
    backgroundColor: Colors.PrimaryWhite,
  },

  text: {
    color: Colors.SecondaryBlue,
  },
});
