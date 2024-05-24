import {View, Image, StyleSheet, Dimensions} from 'react-native';
import {Text} from './rneui';
import React from 'react';
import {Colors} from '../utils/Colors';
import AntDesign from 'react-native-vector-icons/AntDesign';
import EvilIcons from 'react-native-vector-icons/EvilIcons';
import {useNav} from '../navigation/RootNavigation';
import {useMasterData} from '../common/MasterData';
import {Button} from '../components/rneui';
import {useTranslation} from 'react-i18next';

interface ServiceCardProps {
  _id: string;
  firstName: string;
  lastName: string;
  subServiceCategory: string;
  profilePic: string;
  homeTown: string;
  averageRate: number;
  noOfReviews: number;
}

// Get screen dimension
const screenWidth = Dimensions.get('window').width;

// RPW is functions to set responsive width
const RPW = (percentage: number) => {
  return (percentage / 100) * screenWidth;
};

export const ServiceCard: React.FC<{item: ServiceCardProps}> = ({item}) => {
  const navigation = useNav();
  const {t} = useTranslation();
  const {getMasterDataValue} = useMasterData();
  const city = getMasterDataValue(item.homeTown);

  return (
    <View className="py-4 px-3 bg-primaryWhite border border-gray-400 rounded-md shadow-sm">
      <View className="flex-row">
        {/* Tasker Profile Image */}
        {item.profilePic === undefined ? (
          <Image
            source={require('../assets/app-images/emptyProfile.jpg')}
            style={styles.Image}
          />
        ) : (
          <Image source={{uri: item.profilePic}} style={styles.Image} />
        )}

        {/* Tasker Details */}
        <View className="ml-5 flex-1">
          <Text className="mt-1 text-base text-secondaryBlack font-semibold">
            {item.firstName} {item.lastName}
          </Text>
          <Text className="text-sm text-primaryGrey font-medium">
            {item.subServiceCategory}
          </Text>

          {/* Reviews & Rating */}
          <View className="mt-1 flex-row">
            <View className="flex-row items-center">
              <AntDesign name="star" size={16} color={Colors.PrimaryYellow} />
              <Text className="ml-2 text-sm font-bold text-SecondaryYellow">
                {item.averageRate}
              </Text>
            </View>
            <Text className="ml-2 text-sm font-light text-secondaryBlue">
              {'('}
              {item.noOfReviews}
              <Text className="font-light text-sm text-secondaryBlue">
                {' '}
                Reviews{')'}{' '}
              </Text>
            </Text>
          </View>

          {/* Location & hourly rate */}
          <View className="mt-1 flex-row justify-between">
            {/* Hourly rate */}
            <View>
              <Text className="ml-1 text-sm font-normal text-primaryBlack">
                Rs: 3000
              </Text>
              {/* Location */}
              <View className="mt-1 flex-row">
                <EvilIcons
                  name="location"
                  size={20}
                  color={Colors.PrimaryBlack}
                />
                <Text className="ml-1 text-sm font-normal text-primaryGrey">
                  {city}
                </Text>
              </View>
            </View>
            <View className="basis-2/6">
              <Button
                title={t('Book')}
                size="md"
                secondary
                onPress={() =>
                  navigation.navigate('TaskerProfile', {taskerID: item._id})
                }
              />
            </View>
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  Image: {
    width: RPW(12),
    height: RPW(12),
    borderRadius: 50,
    resizeMode: 'cover',
  },
});
