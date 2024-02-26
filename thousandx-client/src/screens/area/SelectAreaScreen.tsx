import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  StatusBar,
  SafeAreaView,
  StyleSheet,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import {Colors} from '../../utils/Colors';
import FontAwesome6 from 'react-native-vector-icons/FontAwesome6';
import {useNav} from '../../navigation/RootNavigation';
import {useTranslation} from 'react-i18next';
import {PrimaryButton} from '../../components/PrimaryButton';
import {DistrictData, TownData} from '../../data/locationData';
import {Dropdown} from 'react-native-element-dropdown';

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

//--------------------------------------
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
//--------------------------------------

export const SelectAreaScreen = () => {
  const navigation = useNav();
  const {t} = useTranslation();
  const [town, setTown] = useState('');
  const [district, setDistrict] = useState('');
  const [isFocus, setIsFocus] = useState(false);
  const [flag1, setFlag1] = useState(false);
  const [flag2, setFlag2] = useState(false);
  const [flag, setFlag] = useState(false);

  useEffect(() => {
    //ErrorMsg(flag, 'text');
  }, [town, district, flag, flag1, flag2]);

  const handleSubmit = () => {
    if (flag1 && flag2) {
      console.log('Submitted', town, district);
      navigation.navigate('Tab');
      setTown('');
      setDistrict('');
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
          <View>
            <TouchableOpacity
              onPress={() => {
                navigation.goBack();
              }}>
              <FontAwesome6
                name="angle-left"
                size={35}
                color={Colors.PrimaryBlack}
              />
            </TouchableOpacity>
          </View>

          <View className="my-8 items-center">
            <Text className="text-2xl font-extrabold text-primaryBlack">
              Select your area
            </Text>
          </View>

          <View className="items-center">
            <Image
              source={require('../../assets/app-images/3_location.png')}
              style={styles.Image}
            />
          </View>

          {/* Call drop down component */}
          <View className="flex-grow my-3">
            {/* Drop down field for select district */}
            <View className="my-3">
              <Text className="mb-2 text-lg font-semibold text-primaryBlack">
                Enter your district
              </Text>
              <Dropdown
                style={[
                  styles.dropdown,
                  isFocus && {borderColor: Colors.PrimaryBlue},
                ]}
                containerStyle={styles.containerStyle}
                placeholderStyle={styles.placeholderStyle}
                selectedTextStyle={styles.selectedTextStyle}
                activeColor={Colors.PrimaryGrey}
                itemTextStyle={styles.itemTextStyle}
                iconStyle={styles.iconStyle}
                data={DistrictData}
                mode="modal"
                //maxHeight={250}
                labelField="label"
                valueField="value"
                placeholder={!isFocus ? 'Select district' : '...'}
                value={district}
                onFocus={() => setIsFocus(true)}
                onBlur={() => setIsFocus(false)}
                dropdownPosition="auto"
                onChange={item => {
                  setDistrict(item.value);
                  setFlag1(true);
                  setIsFocus(false);
                }}
              />
              {/* Display error message */}
              {flag && !flag1 ? (
                <ErrorMsg flag={flag1} message="Select town" />
              ) : null}
            </View>

            {/* Drop down field for select town */}
            <View className="">
              <Text className="mb-2 text-lg font-semibold text-primaryBlack">
                Enter your home town
              </Text>
              <Dropdown
                style={[
                  styles.dropdown,
                  isFocus && {borderColor: Colors.PrimaryBlue},
                ]}
                containerStyle={styles.containerStyle}
                placeholderStyle={styles.placeholderStyle}
                selectedTextStyle={styles.selectedTextStyle}
                activeColor={Colors.PrimaryGrey}
                itemTextStyle={styles.itemTextStyle}
                iconStyle={styles.iconStyle}
                data={TownData}
                mode="modal"
                //maxHeight={250}
                labelField="label"
                valueField="value"
                placeholder={!isFocus ? 'Select town' : '...'}
                value={town}
                onFocus={() => setIsFocus(true)}
                onBlur={() => setIsFocus(false)}
                dropdownPosition="auto"
                onChange={item => {
                  setTown(item.value);
                  setFlag2(true);
                  setIsFocus(false);
                }}
              />
              {/* Display error message */}
              {flag && !flag2 ? (
                <ErrorMsg flag={flag2} message="Select town" />
              ) : null}
            </View>
          </View>

          {/* Call button component */}
          <View className="mt-5">
            <PrimaryButton text="Continue" action={handleSubmit} flag={true} />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
const styles = StyleSheet.create({
  Image: {
    width: RPW(60),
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
