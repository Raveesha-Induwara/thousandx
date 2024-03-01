import React, {useState, useEffect} from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';
import Header from '../../components/Header/HeaderNav';
import {useNavigation} from '@react-navigation/native';
import AntDesign from 'react-native-vector-icons/AntDesign';
import {Colors} from '../../utils/Colors';
import AsyncStorage from '@react-native-async-storage/async-storage';
import AddressForm from '../../components/form/lib/AddressForm';

const AddressManage = () => {
  const navigation = useNavigation();
  const [selectedAddressIndex, setSelectedAddressIndex] = useState(null);
  const [isAddingAddress, setAddingAddress] = useState(false);
  const [addresses, setAddresses] = useState([]);

  useEffect(() => {
    const loadAddresses = async () => {
      try {
        const storedAddresses = await AsyncStorage.getItem('addresses');
        if (storedAddresses) {
          setAddresses(JSON.parse(storedAddresses));
        }
      } catch (error) {
        console.error('Error loading addresses:', error);
      }
    };

    loadAddresses();
  }, []);

  const saveAddressesToLocal = async (newAddresses: String) => {
    try {
      await AsyncStorage.setItem('addresses', JSON.stringify(newAddresses));
    } catch (error) {
      console.error('Error saving addresses to local storage:', error);
    }
  };

  const handleAddAddress = () => {
    setAddingAddress(true);
  };

  const handleEditAddress = (index: number) => {
    setSelectedAddressIndex(index);
    setAddingAddress(true);
  };

  const handleAddressSubmit = (newAddress: String) => {
    let updatedAddresses = [...addresses];

    if (selectedAddressIndex !== null) {
      updatedAddresses[selectedAddressIndex] = newAddress;
    } else {
      updatedAddresses = [...addresses, newAddress];
    }

    setAddresses(updatedAddresses);
    saveAddressesToLocal(updatedAddresses);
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
  const handleDeleteAddress = (index: number) => {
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
          onPress: () => {
            const updatedAddresses = [...addresses];
            updatedAddresses.splice(index, 1);
            setAddresses(updatedAddresses);
            saveAddressesToLocal(updatedAddresses);
            setSelectedAddressIndex(null);
          },
          style: 'destructive',
        },
      ],
    );
  };

  return (
    <>
      <Header
        title={'Manage Address'}
        onPress={() => {
          navigation.goBack();
        }}
      />
      <TouchableOpacity
        className="relative top-0 left-0 right-0 bg-primaryBlue p-2 rounded-md m-4 mt-6 items-center"
        onPress={handleAddAddress}>
        <Text className="font-bold text-lg text-white ">Add Address</Text>
      </TouchableOpacity>
      <View className="flex-1 p-4 justify-center">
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
                <Text className="text-lg font-bold mb-1 text-black">
                  {address.title}
                </Text>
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
                  className='bg-red-700 p-2 rounded-md m-1'
                  onPress={() => handleDeleteAddress(index)}>
                  <Text className="text-white font-bold">Delete</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </ScrollView>
        {isAddingAddress && (
          <AddressForm
            onSubmit={handleAddressSubmit}
            onClose={handleAddressClose}
            initialValues={
              selectedAddressIndex !== null
                ? addresses[selectedAddressIndex]
                : null
            }
          />
        )}
      </View>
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
