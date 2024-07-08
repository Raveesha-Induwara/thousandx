import React from 'react';
import {useTranslation} from 'react-i18next';
import {View, FlatList} from 'react-native';
import {Text} from '../../components/rneui';
import {privacyPolicy} from '../../data/PrivacyPolicy';

const PrivacyPolicyScreen = () => {
  const {t} = useTranslation();
  const currentYear = new Date().getFullYear(); // Get the current year
  const policy = privacyPolicy;
  return (
    <View className="flex-1 p-5 bg-primaryWhite">
      {/* FlatList to render privacy policy sections */}
      <FlatList
        data={policy}
        renderItem={({item}) => (
          <View className="mb-5">
            <Text className="font-bold mb-2 text-black text-base">
              {t(item.title)}
            </Text>
            {/* Mapping through data array to render each item */}
            {item.data.map((text, index) => (
              <Text key={index} className="text-base mb-1">
                {t(text)}
              </Text>
            ))}
          </View>
        )}
        keyExtractor={(item, index) => index.toString()}
        // Footer text displaying copyright information
        ListFooterComponent={
          <Text className="text-center mt-5 mb-5 text-xs text-gray-800">
            {t(
              `© All rights reserved ${currentYear} | Skymax Engineering Private Limited`,
            )}
          </Text>
        }
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

export default PrivacyPolicyScreen;
