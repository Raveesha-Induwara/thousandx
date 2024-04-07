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
import {addressInfo} from '../../data/AddressData';
//import RadioGroup from 'react-native-radio-buttons-group';
// import Header from '../../components/header/HeaderJiyath';
import {Header} from '../../components/HeaderNav';
import {Button} from '@rneui/themed';
//import {Address} from '../../components/form/lib/AddressForm';


// BookingInitiatingScreen component
export const BookingInitiatingScreen: Screen<'BookingInitiation'> = ({
  route,
}) => {
  const navigation = useNav(); // Navigation instance
  const {t} = useTranslation(); // Translation function
  const [isComponentVisible, setIsComponentVisible] = useState(false); // State to manage component visibility
  //const [addresses, setAddresses] = useState<Address[]>([]); // State to manage addresses
  const [selectedAddressIndex, setSelectedAddressIndex] = useState<
    number | null
  >(null); // State to manage selected address index
  const [isAddingAddress, setAddingAddress] = useState(false); // State to manage adding address
  const [selectedRadio, setSelectedRadio] = useState(addressInfo);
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
  const navigateToPaymentMethodScreen = () => {
    navigation.navigate('PaymentMethod');
  };

  const navigateToAddNewLocationScreen = () => {
    navigation.navigate('AddServiceRequiredAddress');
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
          {/* <View className="mt-5">
            <Header title={t('Booking')} />
          </View> */}
          <View style={{marginHorizontal: RPW(6)}}>
            <View className="my-10 flex flex-row space-x-5">
              <Icon
                name="location-crosshairs"
                size={25}
                color={Colors.PrimaryBlack}></Icon>
              <Text className="text-lg font-semibold">
                Use my current locations
              </Text>
            </View>

            {/* Conditionally render the address form */}
            {isComponentVisible && <View />}

            {/* Render radio buttons */}
            {/* <RadioButton data={addressInfo}></RadioButton> */}

            <View>
              {/* Mapping through data to render radio buttons */}
              {addressInfo.map(item => (
                <TouchableOpacity
                  //className="bg-primaryYellow text-black mb-5"
                  //  style={styles.bg}

                  key={item.id}
                  onPress={() => {
                    // {handlePress}
                    setSelectedRadio(item.id);
                    setValue2(item.value2);
                    setValue3(item.value3);
                    setValue4(item.value4);
                    setValue5(item.value5);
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

                    <View className="flex flex-col divide-y divide-black ">
                      <View>
                        {/* Displaying text values */}
                        <Text
                          className="font-semibold"
                          style={selectedRadio === item.id && styles.text}>
                          {item.value1}
                        </Text>
                        <Text
                          className="text-sm text-primaryGrey"
                          style={selectedRadio === item.id && styles.text}>
                          {item.value2}, {item.value3}, {item.value4},
                          {item.value5}
                        </Text>
                      </View>
                    </View>
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <Pressable onPress={navigateToAddNewLocationScreen}>
            <View
              className="flex flex-row space-x-5 pt-10"
              style={{marginHorizontal: RPW(6)}}>
              <Icon
                name="location-dot"
                size={25}
                color={Colors.SecondaryBlue}></Icon>
              <Text className="text-lg font-semibold text-primaryBlue">
                Add different location
              </Text>
            </View>
          </Pressable>

          <View className=" flex flex-row justify-center pt-20 pb-20 pl-12">
            <Button
              buttonStyle={[
                {
                  height: 50,
                  width: 300,
                  marginRight: 50,
                  backgroundColor: Colors.PrimaryBlue,
                  marginVertical: RPH(6),
                  borderRadius:0
                },
              ]}
              onPress={navigateToPaymentMethodScreen}>
              Confirm Location
            </Button>
          </View>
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
    borderColor: Colors.PrimaryWhite, // Using PrimaryBlue color from Colors
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  radioBg: {
    backgroundColor: Colors.PrimaryWhite, // Using PrimaryBlue color from Colors
    width: 14,
    height: 14,
    borderRadius: 20,
  },

  touchable: {
    paddingLeft: 10,
    marginBottom: 5,
    borderRadius: 0,
    backgroundColor: Colors.PrimaryWhite,
    color: Colors.PrimaryWhite,
  },
  selected: {
    color: Colors.PrimaryWhite,
    backgroundColor: Colors.SecondaryBlue,
  },

  text: {
    color: Colors.PrimaryWhite,
  },
});
