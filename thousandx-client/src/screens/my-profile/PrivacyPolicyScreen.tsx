import React from 'react';
import {useTranslation} from 'react-i18next';
import {View, FlatList} from 'react-native';
import {Text} from '../../components/rneui';

const PrivacyPolicyScreen = () => {
  const {t} = useTranslation();
  const currentYear = new Date().getFullYear(); // Get the current year
  // Privacy policy data
  const privacyPolicy = [
    {
      title: 'Information We Collect',
      data: [
        'We collect information you provide directly to us, such as when you create or modify your account, contact customer support, or otherwise communicate with us.',
        'We also collect information automatically when you use our services, including your usage details, device information, and location information.',
      ],
    },
    {
      title: 'How We Use Your Information',
      data: [
        'We may use the information we collect to provide, maintain, and improve our services, personalize your experience, and to communicate with you about our products and services.',
        'We may also use your information to analyze usage trends and preferences, and to protect the security and integrity of our services.',
      ],
    },
    {
      title: 'Data Sharing and Disclosure',
      data: [
        'We may share your information with third-party service providers who perform services on our behalf, such as payment processing, data analysis, and marketing.',
        'We may also share your information in response to legal requests, to protect our rights or property, or to enforce our terms of service.',
      ],
    },
    {
      title: 'Your Choices and Rights',
      data: [
        'You may update, correct, or delete your account information at any time by accessing your account settings.',
        'You have the right to opt-out of certain data processing activities, such as targeted advertising or analytics tracking.',
      ],
    },
    {
      title: 'Security Measures',
      data: [
        'We take reasonable measures to protect your information from unauthorized access, use, or disclosure.',
        'However, no method of transmission over the internet or electronic storage is completely secure, so we cannot guarantee absolute security.',
      ],
    },
  ];

  return (
    <View className="flex-1 p-5 bg-primaryWhite">
      {/* FlatList to render privacy policy sections */}
      <FlatList
        data={privacyPolicy}
        renderItem={({item}) => (
          <View className="mb-5">
            <Text className="font-bold mb-2 text-black text-base">
              {item.title}
            </Text>
            {/* Mapping through data array to render each item */}
            {item.data.map((text, index) => (
              <Text key={index} className="text-base mb-1">
                {text}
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
