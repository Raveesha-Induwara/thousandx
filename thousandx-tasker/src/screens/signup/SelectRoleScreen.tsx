import React, {useEffect, useState} from 'react';
import {
  Dimensions,
  StyleSheet,
  View,
  KeyboardAvoidingView,
  Image,
} from 'react-native';
import {Button, ScrollView, Text} from '../../components/rneui.tsx';
import {CheckBox} from '@rneui/themed';
import {Colors} from '../../utils/Colors.ts';
import {useTranslation} from 'react-i18next';
import {Screen, useNav} from '../../navigation/RootNavigation.tsx';
import Icon from 'react-native-vector-icons/AntDesign';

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

export const SelectRoleScreen: Screen<'SelectRole'> = ({route}) => {
  const navigation = useNav();
  const {t} = useTranslation();
  const [isChecked1, setIsChecked1] = useState<boolean>(false);
  const [isChecked2, setIsChecked2] = useState<boolean>(false);
  const [isButtonEnabled, setIsButtonEnabled] = useState<boolean>(false);

  useEffect(() => {
    // Enable the button if one of the checkboxes is checked
    setIsButtonEnabled(isChecked1 || isChecked2);
  }, [isChecked1, isChecked2]);

  const handleCheck1 = () => {
    setIsChecked1(true);
    setIsChecked2(false);
  };

  const handleCheck2 = () => {
    setIsChecked1(false);
    setIsChecked2(true);
  };

  return (
    <KeyboardAvoidingView className="flex-1 bg-primaryWhite">
      <ScrollView
        showsVerticalScrollIndicator={false}
        style={{
          marginHorizontal: RPW(8),
          marginTop: RPH(10),
        }}>
        <View className="items-center my-8">
          <Text className="text-2xl font-semibold text-primaryBlack">
            {t('SignUp As')}?
          </Text>
          <Text className="mt-3 text-base font-normal text-secondaryBlack">
            {t('Please select your role for this app')}
          </Text>
        </View>

        <View>
          <CheckBox
            className="my-1 text-lg font-semibold"
            checked={isChecked1}
            onPress={handleCheck1}
            title={t('For Me')}
            checkedIcon={
              <Icon name="check" size={20} color={Colors.PrimaryBlue} />
            }
          />
          {/* Image */}
          <View className="items-center my-1">
            <Image
              source={require('../../assets/app-images/onboarding-1.jpg')}
              style={styles.imageStyle}
            />
          </View>

          <CheckBox
            checked={isChecked2}
            onPress={handleCheck2}
            title={t('For My Business')}
            checkedIcon={
              <Icon name="check" size={20} color={Colors.PrimaryBlue} />
            }
          />
          {/* Image */}
          <View className="items-center my-1">
            <Image
              source={require('../../assets/app-images/myBusiness.jpg')}
              style={styles.imageStyle}
            />
          </View>
        </View>
      </ScrollView>
      {/* Button */}
      <View className="mx-6 mb-8">
        <Button
          title={t('Continue')}
          onPress={() => {
            if (isButtonEnabled) {
              if (isChecked1) {
                navigation.navigate('SignUpForm', {
                  role: 'individual',
                  phone: route.params.phone,
                });
              } else {
                navigation.navigate('SignUpForm', {
                  role: 'business',
                  phone: route.params.phone,
                });
              }
            }
          }}
          secondary
          disabled={!isButtonEnabled} // Disable the button if no checkbox is checked
        />
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  imageStyle: {
    height: RPH(20),
    resizeMode: 'contain',
  },
});
