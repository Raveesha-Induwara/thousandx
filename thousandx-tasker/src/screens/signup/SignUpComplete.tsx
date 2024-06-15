import {Screen, useNav} from '../../navigation/RootNavigation';
import {Dimensions, View, StatusBar, BackHandler} from 'react-native';
import {Text} from '../../components/rneui';
import React, {useCallback} from 'react';
import {useTranslation} from 'react-i18next';
import Icon from 'react-native-vector-icons/FontAwesome6';
import {Colors} from '../../utils/Colors';
import {useFocusEffect} from '@react-navigation/native';
import {useConnection, useUser} from '@sezenta/react-native-connection';

// Get screen dimension
const screenWidth = Dimensions.get('window').width;
const screenHeight = Dimensions.get('window').height;

// RPH and RPW are functions to set responsive width and height
const RPW = (percentage: number) => {
  return (percentage / 100) * screenWidth;
};

const RPH = (percentage: number) => {
  return (percentage / 100) * screenHeight;
};

export const SignUpComplete: Screen<'SignUpComplete'> = ({route}) => {
  const user = useUser();
  const navigation = useNav();
  const {t} = useTranslation();
  const connection = useConnection();

  // update tasker details
  useFocusEffect(
    useCallback(() => {
      const updateUserDetails = async () => {
        if (route.params.details.role === 'individual') {
          const {
            first_name,
            last_name,
            district,
            city,
            main_category,
            sub_category,
            role,
          } = route.params.details;
          try {
            await connection.patch(`tasker/${user._id}`, {
              firstName: first_name,
              lastName: last_name,
              serviceCategory: main_category,
              subServiceCategory: sub_category,
              district: district,
              homeTown: city,
              serviceType: role,
            });
            setTimeout(() => {
              navigation.navigate('Tab');
            }, 2000);
          } catch (e) {
            console.error('Error', e);
          }
        } else {
          const {
            name,
            regNumber,
            district,
            city,
            main_category,
            sub_category,
            role,
          } = route.params.details;
          try {
            await connection.patch(`tasker/${user._id}`, {
              firstName: name,
              serviceCharge: regNumber,
              district: district,
              homeTown: city,
              serviceCategory: main_category,
              subServiceCategory: sub_category,
              serviceType: role,
            });
            setTimeout(() => {
              navigation.navigate('Tab');
            }, 3000);
          } catch (e) {
            console.error('Error', e);
          }
        }
      };
      updateUserDetails();
    }, [connection, navigation, route.params, user._id]),
  );

  // Back handler function
  // Stop Go to back screen
  const handlerBackPress = () => {
    BackHandler.removeEventListener;
    return true;
  };

  useFocusEffect(() => {
    BackHandler.addEventListener('hardwareBackPress', handlerBackPress);
    return () => {
      BackHandler.removeEventListener('hardwareBackPress', handlerBackPress);
    };
  });

  return (
    <View className="flex-1 bg-white">
      <StatusBar
        backgroundColor={Colors.PrimaryWhite}
        barStyle={'dark-content'}
      />
      <View
        className="flex-grow"
        style={{marginHorizontal: RPW(6), marginVertical: RPH(20)}}>
        <View>
          <View className="pb-8 flex-row justify-center">
            <Icon name="circle-check" size={175} color={Colors.SecondaryBlue} />
          </View>

          <View className="flex-row justify-center mb-5">
            <Text className="text-lg font-medium">
              {t('Your account create successfully')}
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
};
