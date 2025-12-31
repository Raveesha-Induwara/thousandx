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
import AntDesign from 'react-native-vector-icons/AntDesign';
import Entypo from 'react-native-vector-icons/Entypo';

// Get screen dimension
const screenWidth = Dimensions.get('window').width;

// RPW is a function to set responsive width
const RPW = (percentage: number) => {
  return (percentage / 100) * screenWidth;
};

const AddressDisplayScreen = () => {
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();
  const [addresses, setAddresses] = useState<Array<any>>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const {t} = useTranslation();
  const user = useUser();
  const connection = useConnection();
  let index: number = 0;

  // Get user addresses as an array
  const fetchDataFromDB = useCallback(() => {
    try {
      if (user) {
        const res = connection.get(`client/address/${user._id}`);
        res.then(response => {
          setAddresses(response.data);
        });
      }
    } catch (e) {
      console.log('Error ', e);
    } finally {
      setIsLoading(false);
    }
  }, [connection, user]);

  // Fetch data
  useFocusEffect(
    useCallback(() => {
      fetchDataFromDB();
    }, [fetchDataFromDB]),
  );

  // Check whether user is already login or not
  const HandleUserLogin = () => {
    Alert.alert(
      t('Log into the app first.'),
      t('Do you wish to register or log in to 1000X?'),
      [
        {
          text: t('No'),
          onPress: () => null,
          style: 'cancel',
        },
        {
          text: t('Yes'),
          onPress: () => navigation.navigate('Welcome'),
        },
      ],
    );
    return true;
  };

  // Delete address
  const deleteAddress = useCallback(async () => {
    //console.log('IndexNo A', index);
    try {
      if (user) {
        await connection.delete(`client/address/${user._id}/${index}`);
      }
    } catch (e) {
      Alert.alert(t('Not Deleted'));
      console.log('Error ', e);
    } finally {
      fetchDataFromDB();
    }
  }, [connection, fetchDataFromDB, index, t, user]);

  // Delete address function
  function handleDeleteAddress(indexNo: number) {
    Alert.alert(t('Delete address'), t('Are you sure to delete?'), [
      {
        text: t('No'),
        onPress: () => null,
        style: 'cancel',
      },
      {
        text: t('Yes'),
        onPress: () => {
          index = indexNo;
          deleteAddress();
        },
      },
    ]);
    return true;
  }

  if (isLoading) {
    return (
      <View className="justify-center flex-1 bg-primaryWhite">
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
          <View className="py-8 ">
            {/* Add Address Button */}
            <View className="">
              <Button
                title={t('Add Address')}
                secondary
                size="sm"
                onPress={() => {
                  user === undefined
                    ? HandleUserLogin()
                    : navigation.navigate('AddressFormScreen');
                }}
              />
            </View>
          </View>
          {/* Display address list */}
          <ScrollView showsVerticalScrollIndicator={false}>
            {addresses.length === 0 ? (
              <Text className="self-center text-base">
                {t('No address added')}
              </Text>
            ) : (
              addresses.map((address, indexNo) => {
                return (
                  <TouchableOpacity key={indexNo}>
                    <View className="flex-row h-auto my-2">
                      <View className="justify-center item-center basis-1/12">
                        <Entypo name="circle" size={10} color="black" />
                      </View>
                      {/* Address */}
                      <View className="flex-row h-auto basis-9/12">
                        <Text className="text-base leading-6 text-secondaryBlack">
                          {address}
                        </Text>
                      </View>

                      {/* Delete button */}
                      <View className="items-end justify-center h-fit basis-2/12">
                        <AntDesign
                          name="delete"
                          size={24}
                          color="red"
                          onPress={() => {
                            handleDeleteAddress(indexNo);
                          }}
                        />
                        {/* <Button
                      title={t('Delete')}
                      error
                      onPress={() => handleDeleteAddress(indexNo)}
                    /> */}
                      </View>
                    </View>
                  </TouchableOpacity>
                );
              })
            )}
          </ScrollView>
        </View>
      </View>
    );
  }
};

export default AddressDisplayScreen;
