import {Screen, useNav} from '../../navigation/RootNavigation';
import {ScrollView, StyleSheet, TouchableOpacity, View} from 'react-native';
import {KeyboardAvoidingView, Text} from '../../components/rneui';
import React, {useMemo, useState } from 'react';
import {useTranslation} from 'react-i18next';
import { Colors } from '../../utils/Colors';
import {Button} from '@rneui/themed';
//import AddressForm from '../../components/form/lib/AddressForm';
import { PrimaryButton } from '../../components/PrimaryButton';
import { AddressData, addressInfo } from '../../data/AddressData';
//import RadioGroup from 'react-native-radio-buttons-group';
import { RadioButton } from '../../components/RadioButton';
import Header from '../../components/header/HeaderNav';
//import {Address} from '../../components/form/lib/AddressForm';
import AsyncStorage from '@react-native-async-storage/async-storage';



// BookingInitiatingScreen component
export const BookingInitiatingScreen: Screen<'BookingInitiation'> = ({route}) => {
  const navigation = useNav(); // Navigation instance
  const {t} = useTranslation(); // Translation function
  const [isComponentVisible, setIsComponentVisible] = useState(false); // State to manage component visibility
  const [addresses, setAddresses] = useState<Address[]>([]); // State to manage addresses
  const [selectedAddressIndex, setSelectedAddressIndex] = useState<number | null>(null); // State to manage selected address index
  const [isAddingAddress, setAddingAddress] = useState(false); // State to manage adding address
  const [selectedRadio, setSelectedRadio] = useState(addressInfo[0].id);

  // Navigate to PaymentMethodScreen
  const navigateToPaymentMethodScreen = () => {
    navigation.navigate('PaymentMethod');
  };

  // // Handle address submission
  // const handleAddressSubmit = (newAddress: Address) => {
  //   // Create a copy of the existing addresses array
  //   let updatedAddresses = [...addresses];
  //   // Check if an address is being edited (selectedAddressIndex is not null)
  //   if (selectedAddressIndex !== null) {
  //     // Update the existing address at the selected index
  //     updatedAddresses[selectedAddressIndex] = newAddress;
  //   } else {
  //     // Add the new address to the end of the array
  //     updatedAddresses = [...addresses, newAddress];
  //   }

  //   // Function to save addresses to local storage
  //   const saveAddressesToLocal = async (newAddresses: Address[]) => {
  //     try {
  //       const addressesString = JSON.stringify(newAddresses);
  //       await AsyncStorage.setItem('addresses', addressesString);
  //     } catch (error) {
  //       console.error('Error saving addresses to local storage:', error);
  //     }
  //   };

  //   // Update the state with the modified addresses
  //   setAddresses(updatedAddresses);
  //   // Save the updated addresses to local storage
  //   saveAddressesToLocal(updatedAddresses);
  //   // Reset the selected address index and stop adding/editing addresses
  //   setSelectedAddressIndex(null);
  //   setAddingAddress(false);
  // };

  // // Handle address form close
  // const handleAddressClose = () => {
  //   setSelectedAddressIndex(null);
  //   setAddingAddress(false);
  // };

  const [selectedId, setSelectedId] = useState(); // State to manage selected radio button id

  // Dynamically loaded component
  const MyDynamicComponent = () => {
    return (
      <View>
        <Text className="text-black text-lg">This component loaded dynamically!</Text>
      </View>
    );
  };

  // Toggle component visibility
  const toggleComponentVisibility = () => {
    setIsComponentVisible(!isComponentVisible); // Toggle the state variable when the button is pressed
  };
  
  return (
    <KeyboardAvoidingView>
      <ScrollView
        keyboardShouldPersistTaps={'handled'}
        className="bg-white h-screen">
        <View className="p-8 pb-0 pt-0 flex justify-start bg-white h-full">
          <Header
            title={'Booking'}
            onPress={() => {
              // Navigating back
              navigation.goBack();
            }}
          />
          <View className="pb-5 pt-5">
            <Text className="text-lg font-semibold">Select Address</Text>
          </View>

          <View className="pb-7">
            <PrimaryButton text='Add New Address' action={toggleComponentVisibility} flag={false}></PrimaryButton>
          </View>

          {/* Conditionally render the address form */}
          {isComponentVisible && navigation.navigate('AddressFormScreen')}

          <View>
            {/* Render radio buttons */}
            {/* <RadioButton data={addressInfo}></RadioButton> */}

            <View>
            {/* Mapping through data to render radio buttons */}
            {addressInfo.map((item) => 
                <TouchableOpacity key={item.id} onPress={() => setSelectedRadio(item.id)}>
                    <View className="flex flex-row justify-start space-x-4">
                        {/* Radio button view */}
                        <View style={styles.radio}>
                            {/* Conditional rendering of radio button background */}
                            {selectedRadio == item.id ? <View style={styles.radioBg}></View> : null}
                        </View>
                        <View className="flex flex-col divide-y divide-black">
                            <View className="pb-5 ">
                                {/* Displaying text values */}
                                <Text className="text-lg text-black">{item.value1},{item.value2},{item.value3},{item.value4},{item.value5}</Text>
                            </View>
                        </View>
                    </View>
                </TouchableOpacity>
            )}
        </View>
          </View>

          <View className="flex-0.2 bg-white pt-8 px-12 ">
            {/* Next button */}
            <TouchableOpacity
              className="bg-primaryBlue rounded-full p-3 items-center"
              onPress={navigateToPaymentMethodScreen}>
              <Text className="text-white font-bold text-base">Next</Text>
            </TouchableOpacity>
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
      borderColor: Colors.PrimaryBlue, // Using PrimaryBlue color from Colors
      borderRadius: 20,
      justifyContent: 'center',
      alignItems: 'center'
  },
  radioBg: {
      backgroundColor: Colors.PrimaryBlue, // Using PrimaryBlue color from Colors
      width: 14,
      height: 14,
      borderRadius: 20
  }
});
