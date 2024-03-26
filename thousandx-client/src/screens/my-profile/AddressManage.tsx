import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import axios from 'axios';
import {NavigationProp, useNavigation} from '@react-navigation/native';
import {RootStackParamList} from '../../navigation/RootNavigation';
import Header from '../../components/header/HeaderNav';
import {useTranslation} from 'react-i18next';
import {Button} from '@rneui/themed';
import {Colors} from '../../utils/Colors';

const AddressDisplayScreen = () => {
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();
  const [addresses, setAddresses] = useState([]);
  const {t} = useTranslation();

  useEffect(() => {
    fetchAddresses();
  }, []);

  const fetchAddresses = async () => {
    try {
      const response = await axios.get(
        'http://10.0.2.2:3000/dev/api/v1/service-category',
      ); // Replace with your backend URL
      setAddresses(response.data);
    } catch (error) {
      console.error('Error fetching addresses:', error);
    }
  };

  const handleEditAddress = (index: number) => {
    // Implement edit address functionality here
    console.log('Edit address:', addresses[index]);
  };

  const handleDeleteAddress = async (index: number) => {
    try {
      await axios.delete(`http://10.0.2.2:3000/dev/api/v1/address/${index}`); // Replace with your backend URL
      const updatedAddresses = [...addresses];
      updatedAddresses.splice(index, 1);
      setAddresses(updatedAddresses);
    } catch (error) {
      console.error('Error deleting address:', error);
    }
  };

  return (
    <View style={styles.container}>
      <Header
        title={t('Manage Address')}
        onPress={() => {
          navigation.goBack();
        }}
      />
      {/* Save Changes Button */}
      <View className="flex-0.2 bg-white pt-6 px-12 ">
        {/* Save Changes Button */}
        <Button
          buttonStyle={{
            backgroundColor: Colors.PrimaryBlue,
            borderColor: 'transparent',
            borderRadius: 80,
          }}
          title={t('Add Address')}
          onPress={() => {
            navigation.navigate('AddressFormScreen');
          }}
        />
      </View>
      <ScrollView>
        {addresses.map((address, index) => (
          <TouchableOpacity
            key={index}
            style={styles.card}
            onPress={() => handleEditAddress(index)}>
            <Text style={styles.addressText}>{address}</Text>
            <TouchableOpacity
              style={styles.deleteButton}
              onPress={() => handleDeleteAddress(index)}>
              <Text style={styles.buttonText}>Delete</Text>
            </TouchableOpacity>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  addButton: {
    backgroundColor: '#4CAF50',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 5,
    alignSelf: 'center',
    marginVertical: 10,
  },
  addButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  card: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    marginHorizontal: 10,
    marginVertical: 5,
    backgroundColor: '#f0f0f0',
    borderRadius: 10,
  },
  addressText: {
    flex: 1,
    fontSize: 16,
  },
  deleteButton: {
    backgroundColor: 'red',
    padding: 10,
    borderRadius: 5,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});

export default AddressDisplayScreen;
