import {
  View,
  Text,
  Image,
  ScrollView,
  Dimensions,
  StatusBar,
  SafeAreaView,
  StyleSheet,
  BackHandler,
  Alert,
} from 'react-native';
import React, {useCallback, useEffect, useState} from 'react';
import {Colors} from '../../utils/Colors';
import {Screen, useNav} from '../../navigation/RootNavigation';
import {useTranslation} from 'react-i18next';
import {Dropdown} from 'react-native-element-dropdown';
import {Button} from '../../components/rneui';
import {useFocusEffect} from '@react-navigation/native';
import {useConnection} from '@sezenta/react-native-connection';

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

// use conditional rendering for display error
interface ErrorMsgProps {
  flag: boolean;
  message: string;
}
const ErrorMsg: React.FC<ErrorMsgProps> = ({flag, message}) => (
  <View>
    {!flag ? (
      <Text className="text-red-500">{message} is required</Text>
    ) : (
      <View>
        <Text className="text-red-500">{}</Text>
      </View>
    )}
  </View>
);

export const SelectAreaScreen: Screen<'SelectArea'> = ({route}) => {
  const navigation = useNav();
  const {t} = useTranslation();
  // Below useStates used for input fields validation
  const [isFocus, setIsFocus] = useState(false);
  const [flag1, setFlag1] = useState(false);
  const [flag2, setFlag2] = useState(false);
  const [flag, setFlag] = useState(false);
  // Below useStates used for api calls
  const [district, setDistrict] = useState('All');
  const [city, setCity] = useState('');
  const [districtData, setDistrictData] = useState<Array<Object>>([]);
  const [cityData, setCityData] = useState<Array<Object>>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const connection = useConnection();

  //--------------------------------------------------------------------
  // Get district data from DB
  useEffect(() => {
    try {
      const res = connection.get('location');
      res.then(response => {
        setDistrictData(response.data);
      });
    } catch (e) {
      console.log('Error ', e);
    }
  }, [connection]);

  // Get city data under relevant district
  useEffect(() => {
    try {
      const res = connection.get(`location/${district}`);
      res.then(response => {
        setCityData(response.data);
      });
    } catch (e) {
      console.log('Error ', e);
    }
  }, [connection, district]);

  // Update the client district and city
  const submit = useCallback(async () => {
    setLoading(true);
    try {
      console.log(route.params.phone);
      const res = connection.patch(`client/${route.params.phone}`, {
        district: district,
        homeTown: city,
      });
      res.then(response => {
        console.log(response.data);
      });
    } catch (e) {
      console.log('Error ', e);
    } finally {
      setLoading(false);
    }
  }, [city, connection, district, route.params.phone]);
  //--------------------------------------------------------------------

  // Back handler function
  // Stop Going back from Select Area to Login
  const handlerBackPress = () => {
    Alert.alert('Exit from App', 'Are you sure want to exit?', [
      {
        text: 'Cancel',
        onPress: () => null,
        style: 'cancel',
      },
      {
        text: 'Exit',
        onPress: () => BackHandler.exitApp(),
      },
    ]);
    return true;
  };

  useFocusEffect(() => {
    BackHandler.addEventListener('hardwareBackPress', handlerBackPress);
    return () => {
      BackHandler.removeEventListener('hardwareBackPress', handlerBackPress);
    };
  });

  const handleFormSubmit = () => {
    if (flag1 && flag2) {
      submit();
      navigation.navigate('Tab');
      setFlag1(false);
      setFlag2(false);
    } else {
      setFlag(true);
    }
  };

  return (
    <SafeAreaView className="flex-1">
      <StatusBar backgroundColor={Colors.PrimaryWhite} />
      <ScrollView
        showsVerticalScrollIndicator={false}
        style={{backgroundColor: Colors.PrimaryWhite}}>
        <View style={{marginHorizontal: RPW(8), marginVertical: RPH(10)}}>
          <View className="my-8 items-center">
            <Text className="text-2xl font-extrabold text-primaryBlack">
              {t('Select your area')}
            </Text>
          </View>

          <View className="-mt-20 -mb-20 items-center">
            <Image
              source={require('../../assets/app-images/location_track.png')}
              style={styles.Image}
            />
          </View>

          {/* Call drop down component */}
          <View className="flex-grow my-3">
            {/* Drop down field for select district */}
            <View className="my-3">
              <Text className="mb-2 text-lg font-semibold text-primaryBlack">
                {t('Select your district')}
              </Text>
              <Dropdown
                style={[styles.dropdown]}
                containerStyle={styles.containerStyle}
                placeholderStyle={styles.placeholderStyle}
                selectedTextStyle={styles.selectedTextStyle}
                activeColor={Colors.SecondaryBlue}
                itemTextStyle={styles.itemTextStyle}
                iconStyle={styles.iconStyle}
                data={districtData}
                mode="modal"
                //maxHeight={250}
                labelField="districtName"
                valueField="districtName"
                value={district}
                placeholder={!isFocus ? t('Select district') : '...'}
                onFocus={() => setIsFocus(true)}
                onBlur={() => setIsFocus(false)}
                dropdownPosition="auto"
                onChange={(item: object) => {
                  setDistrict(item.districtName);
                  setFlag1(true);
                  setIsFocus(false);
                }}
              />

              {/* Display error message */}
              {flag && !flag1 ? (
                <ErrorMsg flag={flag1} message="Select city" />
              ) : null}
            </View>

            {/* Drop down field for select city */}
            <View className="">
              <Text className="mb-2 text-lg font-semibold text-primaryBlack">
                {t('Select your city')}
              </Text>
              <Dropdown
                style={[styles.dropdown]}
                containerStyle={styles.containerStyle}
                placeholderStyle={styles.placeholderStyle}
                selectedTextStyle={styles.selectedTextStyle}
                activeColor={Colors.SecondaryBlue}
                itemTextStyle={styles.itemTextStyle}
                iconStyle={styles.iconStyle}
                data={cityData}
                mode="modal"
                //maxHeight={250}
                labelField="townName"
                valueField="townName"
                value={city}
                placeholder={!isFocus ? t('Select city') : '...'}
                onFocus={() => setIsFocus(true)}
                onBlur={() => setIsFocus(false)}
                dropdownPosition="auto"
                onChange={item => {
                  setCity(item.townName);
                  setFlag2(true);
                  setIsFocus(false);
                }}
              />
              {/* Display error message */}
              {flag && !flag2 ? (
                <ErrorMsg flag={flag2} message="Select city" />
              ) : null}
            </View>
          </View>

          <View className="mt-5">
            <Button
              title={t('Continue')}
              loading={loading}
              buttonStyle={{
                backgroundColor: Colors.SecondaryBlue,
              }}
              onPress={handleFormSubmit}
            />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  Image: {
    marginTop: -30,
    width: RPW(80),
    resizeMode: 'contain',
  },
  dropdown: {
    height: 50,
    borderColor: Colors.SecondaryGrey,
    borderWidth: 2,
    borderRadius: 8,
    paddingHorizontal: 8,
  },
  containerStyle: {
    backgroundColor: Colors.PrimaryLightGrey,
  },
  placeholderStyle: {
    marginLeft: 5,
    fontSize: 18,
    color: Colors.PrimaryBlack,
  },
  selectedTextStyle: {
    marginLeft: 5,
    fontSize: 16,
    fontWeight: '700',
    color: Colors.PrimaryBlack,
  },
  itemTextStyle: {
    fontSize: 16,
    color: Colors.PrimaryBlack,
  },
  iconStyle: {
    width: 30,
    height: 30,
    tintColor: Colors.PrimaryBlack,
  },
});
