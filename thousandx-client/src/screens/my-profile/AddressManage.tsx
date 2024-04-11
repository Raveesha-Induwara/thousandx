import React, {useState, useCallback} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Dimensions,
  Alert,
} from 'react-native';
import {
  NavigationProp,
  useFocusEffect,
  useNavigation,
} from '@react-navigation/native';
import {RootStackParamList} from '../../navigation/RootNavigation';
import {useTranslation} from 'react-i18next';
import {Button} from '../../components/rneui';
import {useConnection} from '@sezenta/react-native-connection';
import {SafeAreaView} from 'react-native-safe-area-context';

// Get screen dimension
const screenWidth = Dimensions.get('window').width;

// RPW and RPH are functions to set responsive width and height
const RPW = (percentage: number) => {
  return (percentage / 100) * screenWidth;
};

const AddressDisplayScreen = () => {
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();
  const [addresses, setAddresses] = useState<Array<any>>([]);
  const [index, setIndex] = useState<number>(0);
  const {t} = useTranslation();
  const connection = useConnection();

  // Get user addresses as an array
  const fetchDataFromDB = useCallback(() => {
    try {
      const res = connection.get('client/address/+94705632854');
      res.then(response => {
        setAddresses(response.data);
      });
    } catch (e) {
      console.log('Error ', e);
    }
  }, [connection]);

  // Fetch data
  useFocusEffect(
    useCallback(() => {
      fetchDataFromDB();
    }, [fetchDataFromDB]),
  );

  // Delete address
  const deleteAddress = useCallback(async () => {
    try {
      await connection.delete(`client/address/+94705632854/${index}`);
    } catch (e) {
      console.log('Error ', e);
    } finally {
      fetchDataFromDB();
    }
  }, [connection, fetchDataFromDB, index]);

  // Delete address function
  const handleDeleteAddress = (indexNo: number) => {
    setIndex(indexNo);
    Alert.alert('Delete address', 'Are you sure to delete?', [
      {
        text: 'No',
        onPress: () => null,
        style: 'cancel',
      },
      {
        text: 'Yes',
        onPress: () => deleteAddress(),
      },
    ]);
    return true;
  };

  return (
    <SafeAreaView className="flex-1 bg-primaryWhite">
      <View className="mt-5">
        <View
          style={{
            marginHorizontal: RPW(8),
          }}>
          {/* Save Changes Button */}
          <View className="mb-8">
            <Button
              title={t('Add Address')}
              onPress={() => {
                navigation.navigate('AddressFormScreen');
              }}
            />
          </View>
          {/* Display address list */}
          <ScrollView showsVerticalScrollIndicator={false}>
            {addresses.length === 0 ? (
              <Text className="self-center text-lg">No address added</Text>
            ) : (
              addresses.map((address, indexNo) => (
                <TouchableOpacity
                  className="flex-row items-center justify-between px-2 py-2 mb-2 rounded-lg bg-primaryLightGrey"
                  key={index}>
                  {/* Address */}
                  <Text className="flex-0.7 text-base text-primaryGrey">
                    {address}
                  </Text>
                  {/* Delete button */}
                  <Button
                    title={t('Delete')}
                    onPress={() => handleDeleteAddress(indexNo)}
                    error
                  />
                </TouchableOpacity>
              ))
            )}
          </ScrollView>
        </View>
        {/* Display address list */}
        <ScrollView showsVerticalScrollIndicator={false}>
          {addresses.length === 0 ? (
            <Text className="text-lg self-center">No address added</Text>
          ) : (
            addresses.map((address, indexNo) => (
              <TouchableOpacity
                className="flex-row mb-2 px-2 py-2 justify-between items-center bg-primaryLightGrey rounded-lg"
                key={index}>
                {/* Address */}
                <Text className="flex-0.7 text-base text-primaryGrey">
                  {address}
                </Text>
                {/* Delete button */}
                <Button
                  title={t('Delete')}
                  error
                  onPress={() => handleDeleteAddress(indexNo)}
                />
              </TouchableOpacity>
            ))
          )}
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};

export default AddressDisplayScreen;
