import {Screen, useNav} from '../../navigation/RootNavigation';
import {
  Dimensions,
  TouchableOpacity,
  View,
  StatusBar,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import {Text, Button} from '../../components/rneui';
import React, {useCallback, useState} from 'react';
import {useTranslation} from 'react-i18next';
import {Colors} from '../../utils/Colors';
import Icon from 'react-native-vector-icons/FontAwesome6';
import classNames from 'classnames';
import {useConnection, useUser} from '@sezenta/react-native-connection';
import {useFocusEffect} from '@react-navigation/native';

// Get screen dimension
const screenWidth = Dimensions.get('window').width;
const screenHeight = Dimensions.get('window').height;

// RPW and RPH are functions to set responsive width and height
const RPW = (percentage: number) => {
  return (percentage / 100) * screenWidth;
};
const RPH = (percentage: number) => {
  return (percentage / 100) * screenHeight;
};

export const SelectAddressScreen: Screen<'SelectAddress'> = ({route}) => {
  const {taskerID, date, time, description} = route.params;
  const navigation = useNav();
  const user = useUser();
  const connection = useConnection();
  const {t} = useTranslation();
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [loading, setLoading] = useState<boolean>(false);
  const [addressList, setAddressList] = useState([]);
  const [selectedAddress, setSelectedAddress] = useState<number>();
  const [error, setError] = useState<boolean>(false);

  // Get user addresses as an array
  const fetchDataFromDB = useCallback(() => {
    try {
      const res = connection.get(`client/address/${user.phone}`);
      res.then(response => {
        console.log(response.data);
        setAddressList(response.data);
        setIsLoading(false);
      });
    } catch (e) {
      console.log('Error ', e);
    }
  }, [connection, user.phone]);

  // Fetch data
  useFocusEffect(
    useCallback(() => {
      fetchDataFromDB();
    }, [fetchDataFromDB]),
  );

  // Confirm button handler method
  const submit = () => {
    return selectedAddress === undefined
      ? setError(true)
      : (setError(false),
        setLoading(true),
        navigation.navigate('PaymentMethod', {
          taskerID: taskerID,
          date: date,
          time: time,
          description: description,
          address: addressList[selectedAddress],
        }));
  };

  if (isLoading) {
    return (
      <View className="flex-1 justify-center">
        <ActivityIndicator size={'large'} color={Colors.PrimaryBlack} />
      </View>
    );
  } else {
    return (
      <View className="flex-1 bg-white">
        <StatusBar
          backgroundColor={Colors.PrimaryWhite}
          barStyle={'dark-content'}
        />
        <View className="flex-1" style={{marginHorizontal: RPW(6)}}>
          <View className="my-10 flex-row justify-center">
            <Icon
              name="location-crosshairs"
              size={25}
              color={Colors.PrimaryBlack}
            />
            <Text className=" ml-3 text-lg font-medium">
              {t('Use my current locations')}
            </Text>
          </View>

          {/* Render Address List */}
          <View>
            {addressList.length === 0 ? (
              <Text className="text-lg self-center font-normal">
                No address added
              </Text>
            ) : (
              addressList.map((address, indexNo) => (
                <TouchableOpacity
                  key={indexNo}
                  onPress={() => {
                    setSelectedAddress(indexNo);
                    setError(false);
                  }}>
                  <View className="flex-row my-5 ">
                    {/* Radio button view */}
                    <View className="basis-1/6 items-center">
                      <View className="w-6 h-6 border-2 rounded-full items-center justify-center">
                        <View
                          className={classNames('w-4 h-4 rounded-full', {
                            'bg-primaryBlue': selectedAddress === indexNo,
                          })}
                        />
                      </View>
                    </View>

                    {/* Displaying text values */}
                    <View className="basis-5/6">
                      {/* <Text className="font-semibold">{item.value1}</Text> */}
                      <Text className="text-base text-primaryGrey">
                        {address}
                      </Text>
                    </View>
                  </View>
                </TouchableOpacity>
              ))
            )}
          </View>

          {/* Display error message */}
          {error ? (
            <View>
              <Text className="text-red-500">
                {t('Address selection is required')}
              </Text>
            </View>
          ) : null}

          {/* Add address */}
          <TouchableOpacity
            style={{marginHorizontal: RPW(6)}}
            onPress={() => {
              navigation.navigate('AddressFormScreen');
            }}>
            <View className="flex flex-row space-x-5 pt-10">
              <Icon
                name="location-dot"
                size={20}
                color={Colors.SecondaryBlue}
              />
              <Text className="text-base font-semibold text-secondaryBlue">
                {t('Add different location')}
              </Text>
            </View>
          </TouchableOpacity>

          {/* Button Container*/}
          <View
            className="absolute flex-row w-full"
            style={styles.ButtonContainer}>
            {/* Reset button */}
            <View className="flex-0.5">
              <Button
                loading={loading}
                title={t('Confirm')}
                secondary
                onPress={() => {
                  submit();
                  setLoading(false);
                }}
              />
            </View>
            {/* Apply button */}
            <View className="flex-0.5 ml-4">
              <Button
                title={t('Skip')}
                secondary
                onPress={() => {
                  navigation.navigate('PaymentMethod', {
                    taskerID: taskerID,
                    date: date,
                    time: time,
                    description: description,
                  });
                }}
              />
            </View>
          </View>
        </View>
      </View>
    );
  }
};

const styles = StyleSheet.create({
  ButtonContainer: {
    height: RPH(10),
    marginTop: RPH(82),
  },
  checkboxContainer: {
    marginLeft: -10,
    marginVertical: 0,
  },
});
