import {Screen, useNav} from '../../navigation/RootNavigation';
import {
  Dimensions,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  TouchableHighlight,
  View,
  Pressable,
} from 'react-native';
import {KeyboardAvoidingView, Text} from '../../components/rneui';
import React, {useState} from 'react';
import {useTranslation} from 'react-i18next';
import {Colors} from '../../utils/Colors';
import Icon from 'react-native-vector-icons/FontAwesome6';
//import AddressForm from '../../components/form/lib/AddressForm';
import {paymentMethodInfo} from '../../data/PaymentMethods';
//import RadioGroup from 'react-native-radio-buttons-group';
import { Header } from '../../components/HeaderNav';
import {Button} from '@rneui/themed';
//import {Address} from '../../components/form/lib/AddressForm';

// BookingInitiatingScreen component
export const PaymentMethodScreen: Screen<'PaymentMethod'> = ({route}) => {
  const navigation = useNav(); // Navigation instance
  const {t} = useTranslation(); // Translation function
  const [isComponentVisible, setIsComponentVisible] = useState(false); // State to manage component visibility
  //const [addresses, setAddresses] = useState<Address[]>([]); // State to manage addresses
  const [selectedAddressIndex, setSelectedAddressIndex] = useState<
    number | null
  >(null); // State to manage selected address index
  const [isAddingAddress, setAddingAddress] = useState(false); // State to manage adding address
  const [selectedRadio, setSelectedRadio] = useState(paymentMethodInfo);
  const [showSelectedOptionView, setShowSelectedOptionView] = useState(false);
  const [backgroundColor, setBackgroundColor] = useState(Colors.PrimaryWhite);
  // const [selectedAddressId, setSelectedAddressId] = useState(addressInfo);
  const [isPressed, setIsPressed] = useState(false);
  const [value2, setValue2] = useState('');
  const [value3, setValue3] = useState('');
  const [value4, setValue4] = useState('');
  const [value5, setValue5] = useState('');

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
  console.log(value2);

  const handlePress = () => {
    setIsPressed(true);
    // You can perform any other actions here when TouchableOpacity is pressed
  };

  const handlePressOut = () => {
    setIsPressed(false);
    // You can perform any other actions here when TouchableOpacity press is released
  };

  return (
    <KeyboardAvoidingView>
      <ScrollView
        keyboardShouldPersistTaps={'handled'}
        className="bg-white h-screen">
        <View className="pb-5 pt-0" style={{marginHorizontal: RPW(6)}}>
        <View className="mt-5">
            <Header title={t('Payment')} />
          </View>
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

            {/* Conditionally render the address form */}
            {isComponentVisible && <View />}

            {/* Render radio buttons */}
            {/* <RadioButton data={addressInfo}></RadioButton> */}

            <View>
              {/* Mapping through data to render radio buttons */}
              {paymentMethodInfo.map(item => (
                <TouchableOpacity
                  //className="bg-primaryYellow text-black mb-5"
                  //  style={styles.bg}

                  key={item.id}
                  onPress={() => {
                    // {handlePress}
                    setSelectedRadio(item.id);
                    //setSelectedRadio(item.value0)
                    toggleView();
                  }}
                  style={[
                    styles.touchable,
                    selectedRadio === item.id && styles.selected,
                  ]}
                  //onPressOut={handlePressOut}
                  //style={[styles.touchable, isPressed && styles.pressed]}
                >
                  {/* {selectedRadio === item.id ? (





                  ) : null}  */}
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
                        {/* Displaying text values */}
                        {/* <Text className="font-semibold" style={selectedRadio===item.id && styles.text}>{item.id}</Text> */}
                        <Text
                          className=" text-primaryGrey"
                          style={selectedRadio === item.id && styles.text}>
                          {item.method}
                        </Text>
                        {/* <View className="flex flex-row justify-between">
                        <Icon name='money-check-dollar' size={25}></Icon>
                        </View> */}
                      </View>
                    </View>
                    <View className="flex flex-col align-middle my-5 pr-3">
                    <Icon name={item.id === 1 ? 'credit-card' : 'sack-dollar'} size={25} color={selectedRadio === item.id ? Colors.SecondaryBlue : Colors.PrimaryGrey}></Icon>
                    </View>
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          </View>


          {selectedRadio === 1 ? (
            <View className=" flex flex-row justify-center pt-20 pb-20 pl-12">
            <Button
              buttonStyle={[
                {
                  height: 50,
                  width: 300,
                  marginRight: 50,
                  backgroundColor: Colors.PrimaryBlue,
                  marginVertical: RPH(6),
                },
              ]}
              onPress={gotoCardDetailsScreen}>
              Confirm & Continue
            </Button>
          </View>

          ) : (
            <View className=" flex flex-row justify-center pt-20 pb-20 pl-12">
            <Button
              buttonStyle={[
                {
                  height: 50,
                  width: 300,
                  marginRight: 50,
                  backgroundColor: Colors.PrimaryBlue,
                  //marginHorizontal: RPW(8),
                  marginVertical: RPH(6),
                },
              ]}
              onPress={gotoCompletedOrderScreen}>
              Confirm Booking
            </Button>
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
    borderRadius: 10,
    borderWidth:2,
    borderBlockColor: Colors.PrimaryGrey,
    backgroundColor: Colors.PrimaryWhite,
    color: Colors.PrimaryWhite,
  },
  selected: {
    borderWidth:2,
    borderColor: Colors.SecondaryBlue,
    backgroundColor: Colors.PrimaryWhite,
  },

  text: {
    color: Colors.SecondaryBlue,
  },
});
