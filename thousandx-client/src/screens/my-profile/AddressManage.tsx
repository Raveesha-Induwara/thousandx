import React, {useState, useCallback} from 'react';
import {
  View,
  TouchableOpacity,
  ScrollView,
  Dimensions,
  Alert,
  ActivityIndicator,
} from 'react-native';
import {
  NavigationProp,
  useFocusEffect,
  useNavigation,
} from '@react-navigation/native';
import {RootStackParamList} from '../../navigation/RootNavigation';
import {useTranslation} from 'react-i18next';
import {useConnection, useUser} from '@sezenta/react-native-connection';
import {Text, Button} from '../../components/rneui';
import {Colors} from '../../utils/Colors';

// Get screen dimension
const screenWidth = Dimensions.get('window').width;

// RPW is a function to set responsive width
const RPW = (percentage: number) => {
  return (percentage / 100) * screenWidth;
};

const AddressDisplayScreen = () => {
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();
  const [addresses, setAddresses] = useState<Array<string>>([]);
  const [index, setIndex] = useState<number>(0);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [loading, setLoading] = useState<boolean>(false);
  const {t} = useTranslation();
  const user = useUser();
  const connection = useConnection();

  // Get user addresses as an array
  const fetchDataFromDB = useCallback(() => {
    try {
      const res = connection.get(`client/address/${user._id}`);
      res.then(response => {
        setAddresses(response.data);
        setIsLoading(false);
      });
    } catch (e) {
      console.log('Error ', e);
    }
  }, [connection, user._id]);

  // Fetch data
  useFocusEffect(
    useCallback(() => {
      fetchDataFromDB();
    }, [fetchDataFromDB]),
  );

  // Delete address
  const deleteAddress = useCallback(async () => {
    try {
      await connection.delete(`client/address/${user._id}/${index}`);
    } catch (e) {
      Alert.alert('Not Deleted');
    } finally {
      setTimeout(() => {
        fetchDataFromDB();
        setLoading(false);
      }, 3000);
    }
  }, [connection, fetchDataFromDB, index, user._id]);

  // Delete address function
  function handleDeleteAddress() {
    Alert.alert('Delete address', 'Are you sure to delete?', [
      {
        text: 'No',
        onPress: () => {
          setLoading(false);
        },
        style: 'cancel',
      },
      {
        text: 'Yes',
        onPress: () => {
          deleteAddress();
        },
      },
    ]);
    return true;
  }

  if (isLoading) {
    return (
      <View className="flex-1 justify-center bg-primaryWhite">
        <ActivityIndicator size={'large'} color={Colors.PrimaryBlack} />
      </View>
    );
  } else {
    return (
      <View className="flex-1 bg-primaryWhite">
        <View
          style={{
            marginHorizontal: RPW(8),
          }}>
          {/* Save Changes Button */}
          <View className="my-8">
            <Button
              title={t('Add Address')}
              secondary
              onPress={() => {
                navigation.navigate('AddressFormScreen');
              }}
            />
          </View>
          {/* Display address list */}
          <ScrollView showsVerticalScrollIndicator={false}>
            {addresses.length === 0 ? (
              <Text className="text-base self-center">No address added</Text>
            ) : (
              addresses.map((address, indexNo) => (
                <TouchableOpacity
                  className="flex-row mb-2 px-2 py-2 justify-between items-center bg-primaryLightGrey rounded-lg"
                  key={indexNo}>
                  {/* Address */}
                  <Text className="flex-0.7 text-base text-primaryGrey">
                    {address}
                  </Text>
                  {/* Delete button */}
                  <Button
                    title={t('Delete')}
                    error
                    size="sm"
                    loading={indexNo === index ? loading : false}
                    onPress={() => {
                      setIndex(indexNo);
                      setLoading(true);
                      handleDeleteAddress();
                    }}
                  />
                </TouchableOpacity>
              ))
            )}
          </ScrollView>
        </View>
      </View>
    );
  }
};

export default AddressDisplayScreen;
