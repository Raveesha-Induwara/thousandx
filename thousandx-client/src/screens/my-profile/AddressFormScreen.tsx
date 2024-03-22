import React, {useState} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import axios from 'axios';
import Header from '../../components/header/HeaderNav';
import {NavigationProp, useNavigation} from '@react-navigation/native';
import {useTranslation} from 'react-i18next';
import {RootStackParamList} from '../../navigation/RootNavigation';

interface AddressFormData {
  houseNameOrNumber: string;
  lane1: string;
  lane2: string;
  town: string;
  province: string;
}

const AddressFormScreen = () => {
  const [formData, setFormData] = useState<AddressFormData>({
    houseNameOrNumber: '',
    lane1: '',
    lane2: '',
    town: '',
    province: '',
  });
  const [errors, setErrors] = useState<Partial<AddressFormData>>({});
  const {t} = useTranslation();
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();

  const handleSubmit = async () => {
    // Reset previous errors
    setErrors({});

    // Validate required fields
    const errorsObj: Partial<AddressFormData> = {};
    if (!formData.houseNameOrNumber.trim()) {
      errorsObj.houseNameOrNumber = 'House Name/Number is required';
    }
    if (!formData.lane1.trim()) {
      errorsObj.lane1 = 'Lane 1 is required';
    }
    if (!formData.town.trim()) {
      errorsObj.town = 'Town is required';
    }
    if (!formData.province.trim()) {
      errorsObj.province = 'Province is required';
    }
    setErrors(errorsObj);

    // Check if there are any errors
    if (Object.keys(errorsObj).length === 0) {
      try {
        // Send data to backend
        await axios.post('http://10.0.2.2:3000/dev/api/v1/address', formData);

        // Handle success, for example, navigate to another screen
      } catch (error) {
        Alert.alert('Address Not submitted');
        console.error('Error submitting address:', error);
        // Handle error, for example, show an alert
      }
    }
  };

  return (
    <View style={styles.container}>
      <Header
        title="Address Form" // Set the header title to a static string
        onPress={() => {
          navigation.goBack();
        }}
      />
      <Text style={styles.label}>House Name or Number</Text>
      <TextInput
        style={styles.input}
        value={formData.houseNameOrNumber}
        onChangeText={text =>
          setFormData({...formData, houseNameOrNumber: text})
        }
        placeholder="Enter house name or number"
        maxLength={100}
      />
      {errors.houseNameOrNumber && (
        <Text style={styles.error}>{errors.houseNameOrNumber}</Text>
      )}

      <Text style={styles.label}>Lane 1</Text>
      <TextInput
        style={styles.input}
        value={formData.lane1}
        onChangeText={text => setFormData({...formData, lane1: text})}
        placeholder="Enter lane 1"
        maxLength={100}
      />
      {errors.lane1 && <Text style={styles.error}>{errors.lane1}</Text>}

      <Text style={styles.label}>Lane 2</Text>
      <TextInput
        style={styles.input}
        value={formData.lane2}
        onChangeText={text => setFormData({...formData, lane2: text})}
        placeholder="Enter lane 2"
        maxLength={100}
      />

      <Text style={styles.label}>Town</Text>
      <TextInput
        style={styles.input}
        value={formData.town}
        onChangeText={text => setFormData({...formData, town: text})}
        placeholder="Enter town"
        maxLength={100}
      />
      {errors.town && <Text style={styles.error}>{errors.town}</Text>}

      <Text style={styles.label}>Province</Text>
      <TextInput
        style={styles.input}
        value={formData.province}
        onChangeText={text => setFormData({...formData, province: text})}
        placeholder="Enter province"
        maxLength={100}
      />
      {errors.province && <Text style={styles.error}>{errors.province}</Text>}

      <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
        <Text style={styles.submitButtonText}>Submit</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#ffffff', // Set background color to white
  },
  label: {
    fontSize: 16,
    marginBottom: 5,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 5,
    padding: 10,
    marginBottom: 10,
  },
  error: {
    color: 'red',
    fontSize: 12,
    marginBottom: 5,
  },
  submitButton: {
    backgroundColor: '#4CAF50',
    paddingVertical: 10,
    borderRadius: 5,
    alignItems: 'center',
  },
  submitButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default AddressFormScreen;
