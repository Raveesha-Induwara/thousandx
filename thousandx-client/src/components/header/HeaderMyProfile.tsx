import React from 'react';
import {View, Text} from 'react-native';
import {useTranslation} from 'react-i18next';

const HeaderMyProfile = () => {
  const {t} = useTranslation();
  return (
    <View className="bg-secondaryBlue flex-row pt-12 flex-initial items-center justify-center">
      <Text className=" text-xl font-bold text-white  ">{t('My Profile')}</Text>
    </View>
  );
};

export default HeaderMyProfile;
