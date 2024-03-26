import React, {useState, useEffect} from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ScrollView,
  Alert,
  StatusBar,
  SafeAreaView,
} from 'react-native';
import {Header} from '../../components/HeaderNav';
import {useNavigation} from '@react-navigation/native';
import AntDesign from 'react-native-vector-icons/AntDesign';
import {Colors} from '../../utils/Colors';
import AsyncStorage from '@react-native-async-storage/async-storage';
import AddressForm from '../../components/form/lib/AddressForm';
import {Address} from '../../components/form/lib/AddressForm';

const AddressManage = () => {
  // Initialize state variables
  const navigation = useNavigation();
  const [selectedAddressIndex, setSelectedAddressIndex] = useState<
    number | null
  >(null);
  const [isAddingAddress, setAddingAddress] = useState(false);
  const [addresses, setAddresses] = useState<Address[]>([]);
  // Load addresses from AsyncStorage on component mount
  useEffect(() => {
    const loadAddresses = async () => {
      try {
        const storedAddresses = await AsyncStorage.getItem('addresses');
        if (storedAddresses) {
          const parsedAddresses: Address[] = JSON.parse(storedAddresses);
          setAddresses(parsedAddresses);
        }
      } catch (error) {
        console.error('Error loading addresses:', error);
      }
    };

    loadAddresses();
  }, []);
  // Save updated addresses to local storage
  const saveAddressesToLocal = async (newAddresses: Address[]) => {
    try {
      const addressesString = JSON.stringify(newAddresses);
      await AsyncStorage.setItem('addresses', addressesString);
    } catch (error) {
      console.error('Error saving addresses to local storage:', error);
    }
  };
  // Handle adding a new address
  const handleAddAddress = () => {
    setAddingAddress(true);
  };
  // Handle editing an existing address
  const handleEditAddress = (index: number) => {
    setSelectedAddressIndex(index);
    setAddingAddress(true);
  };
  // Define a function to handle address submission
  const handleAddressSubmit = (newAddress: Address) => {
    // Create a copy of the existing addresses array
    let updatedAddresses = [...addresses];
    // Check if an address is being edited (selectedAddressIndex is not null)
    if (selectedAddressIndex !== null) {
      // Update the existing address at the selected index
      updatedAddresses[selectedAddressIndex] = newAddress;
    } else {
      // Add the new address to the end of the array
      updatedAddresses = [...addresses, newAddress];
    }

    // Update the state with the modified addresses
    setAddresses(updatedAddresses);
    // Save the updated addresses to local storage
    saveAddressesToLocal(updatedAddresses);
    // Reset the selected address index and stop adding/editing addresses
    setSelectedAddressIndex(null);
    setAddingAddress(false);
  };

  const handleAddressClose = () => {
    setSelectedAddressIndex(null);
    setAddingAddress(false);
  };

  const handleAddressSelect = (index: number) => {
    if (selectedAddressIndex !== index) {
      setSelectedAddressIndex(index);
    } else {
      // If the selected index is the same, unselect it
      setSelectedAddressIndex(null);
    }
  };
  // Define a function to handle address deletion
  const handleDeleteAddress = (index: number) => {
    // Show an alert dialog to confirm address deletion
    Alert.alert(
      'Confirm Delete',
      'Are you sure you want to delete this address?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Delete',
          onPress: async () => {
            const updatedAddresses = [...addresses]; // Create a copy of the existing addresses array
            updatedAddresses.splice(index, 1); // Remove the address at the specified index
            setAddresses(updatedAddresses); // Update the state with the modified addresses
            setSelectedAddressIndex(null); // Reset the selected address index

            // Save the updated addresses to local storage
            await saveAddressesToLocal(updatedAddresses);
          },
          style: 'destructive', // Style the button as a destructive action
        },
      ],
    );
  };

  return (
    <>
      <StatusBar
        backgroundColor={Colors.PrimaryWhite}
        barStyle={'dark-content'}
      />
      <ScrollView className="flex-1 bg-white">
        {/* Call the Header component */}
        <Header title="Edit Profile" />

        <View className="flex-1 p-4 justify-center">
          <TouchableOpacity
            className="relative top-0 left-0 right-0 bg-primaryBlue p-2 rounded-md m-4 mt-6 items-center"
            onPress={handleAddAddress}>
            <Text className="font-bold text-lg text-white ">Add Address</Text>
          </TouchableOpacity>
          <View className="h-1" />
          <ScrollView className="flex-grow">
            {addresses.map((address, index) => (
              <View
                key={index}
                style={[
                  styles.addressCard,
                  selectedAddressIndex === index && styles.selectedAddress,
                ]}>
                <TouchableOpacity
                  className="w-7 h-7 rounded-2xl outline-blue-900 border-2 mr-3 bg-white justify-center items-center"
                  onPress={() => handleAddressSelect(index)}>
                  {selectedAddressIndex === index && (
                    <AntDesign
                      name="checkcircle"
                      size={20}
                      color={Colors.PrimaryBlack}
                    />
                  )}
                </TouchableOpacity>
                <View className="flex-row flex-1">
                  <Text className="items-center text-base text-black">
                    {address.houseNumber}, {address.laneName}, {address.town},{' '}
                    {address.province}
                  </Text>
                </View>
                <View className="flex-row items-center">
                  <TouchableOpacity
                    className="bg-primaryBlue p-2 rounded-md m-1"
                    onPress={() => handleEditAddress(index)}>
                    <Text className="text-white font-bold">Edit</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    className="bg-red-700 p-2 rounded-md m-1"
                    onPress={() => handleDeleteAddress(index)}>
                    <Text className="text-white font-bold">Delete</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))}
          </ScrollView>
          {isAddingAddress && (
            <AddressForm
              onSubmit={(newAddress: Address) =>
                handleAddressSubmit(newAddress)
              }
              onClose={handleAddressClose}
              initialValues={
                selectedAddressIndex !== null
                  ? addresses[selectedAddressIndex]
                  : null
              }
            />
          )}
        </View>
      </ScrollView>
    </>
  );
};

const styles = StyleSheet.create({
  addressCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    backgroundColor: 'white',
    borderRadius: 12,
    marginBottom: 12,
    justifyContent: 'space-between',
  },
  selectedAddress: {
    borderWidth: 2,
    borderColor: 'lightblue',
  },
});

export default AddressManage;
