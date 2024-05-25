import {
  View,
  Dimensions,
  ScrollView,
  Pressable,
  ActivityIndicator,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import {Screen, useNav} from '../../navigation/RootNavigation';
import {Text} from '../../components/rneui';
import Icon from 'react-native-vector-icons/FontAwesome6';
import {Colors} from '../../utils/Colors';
import {SafeAreaView} from 'react-native-safe-area-context';
import {useConnection, useUser} from '@sezenta/react-native-connection';
import {useTranslation} from 'react-i18next';
import {useMasterData} from '../../common/MasterData';

// Get screen dimension
const screenWidth = Dimensions.get('window').width;

// RPW and RPH are functions to set responsive width and height
const RPW = (percentage: number) => {
  return (percentage / 100) * screenWidth;
};

export const PersonalDetailsScreen: Screen<'PersonalDetails'> = () => {
  const user = useUser();
  const {t} = useTranslation();
  const navigation = useNav();
  const connection = useConnection();
  const {getMasterDataValue} = useMasterData();
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [details, setDetails] = useState({
    firstName: '',
    lastName: '',
    NIC: '',
    homeTown: '',
    email: '',
  });

  // Get user details from the database
  useEffect(() => {
    try {
      //Get the current saved profile pic if available
      const res = connection.get(`tasker/personal_details/${user._id}`);
      res.then(response => {
        setDetails(response.data);
        setIsLoading(false);
      });
    } catch (e) {
      console.log(e);
    }
  }, [connection, user._id]);

  // Render loading indicator while initial data is loading
  if (isLoading) {
    return (
      <View className="flex-1 justify-center bg-white">
        <ActivityIndicator size={'large'} color={Colors.PrimaryBlack} />
      </View>
    );
  } else {
    return (
      <SafeAreaView className="flex-1 bg-white">
        <ScrollView
          keyboardShouldPersistTaps={'handled'}
          showsVerticalScrollIndicator={false}
          style={{marginHorizontal: RPW(10)}}
          className="flex-1 bg-white">
          <View className="flex-1 bg-white mt-10">
            <View className="flex flex-col mb-7">
              <Text className="text-base font-bold text-SecondaryGrey">
                {t('Full Name')}
              </Text>
              <Text className="text-SecondaryGrey">
                {details.firstName} {details.lastName}
              </Text>
            </View>
            <View className="flex flex-col mb-7">
              <Text className="text-base font-bold text-SecondaryGrey">
                {t('NIC')}
              </Text>
              <Text className="text-SecondaryGrey">{details.NIC}</Text>
            </View>
            <View className="flex flex-col mb-7">
              <Text className="text-base font-bold text-SecondaryGrey">
                {t('Email')}
              </Text>
              <Text className="text-SecondaryGrey">{details.email}</Text>
            </View>
            <View className="flex flex-col mb-7">
              <Text className="text-base font-bold text-SecondaryGrey">
                {t('Home town')}
              </Text>
              <Text className="text-SecondaryGrey">
                {getMasterDataValue(details.homeTown)}
              </Text>
            </View>
          </View>
          <View className="flex flex-row justify-end">
            <Pressable
              onPress={() => navigation.navigate('EditProfile')}
              style={{marginVertical: RPW(60), marginHorizontal: RPW(0)}}>
              <View className="rounded-full bg-secondaryBlue p-3">
                <Icon name="edit" size={30} color={Colors.PrimaryWhite} />
              </View>
            </Pressable>
          </View>
        </ScrollView>
      </SafeAreaView>
    );
  }
};
