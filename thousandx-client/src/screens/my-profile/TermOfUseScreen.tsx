import React from 'react';
import {View, FlatList} from 'react-native';
import {Text} from '../../components/rneui';
import {useTranslation} from 'react-i18next';
interface TermItem {
  id: string;
  title: string;
  content: string[];
}
// Data for terms of use
const data = [
  // Each object represents a section of terms
  {
    id: '1',
    title: 'General',
    content: [
      '1.1. By using [Your Application Name], you represent and warrant that you are at least 18 years of age and have the legal capacity to enter into these terms of use.',
      '1.2. Our application connects users with various service providers ("Service Providers") for services such as [provide examples of services].',
      '1.3. These terms of use constitute a legally binding agreement between you and [Your Company Name]. If you do not agree to these terms, you may not use our application.',
    ],
  },
  {
    id: '2',
    title: 'User Accounts',
    content: [
      '2.1. In order to use certain features of our application, you may be required to create a user account. You agree to provide accurate, current, and complete information during the registration process.',
      '2.2. You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account. You agree to notify us immediately of any unauthorized use of your account.',
    ],
  },
  {
    id: '3',
    title: 'Use of Services',
    content: [
      '3.1. You agree to use [Your Application Name] only for lawful purposes and in accordance with these terms of use.',
      '3.2. You acknowledge that we do not provide the services offered by the Service Providers and are not responsible for the quality, safety, or legality of such services. You agree to use the services of Service Providers at your own risk.',
      "3.3. You agree not to engage in any conduct that could damage, disable, or impair our application or interfere with any other party's use of our application.",
    ],
  },
  {
    id: '4',
    title: 'Intellectual Property',
    content: [
      '4.1. The content, trademarks, logos, and other intellectual property rights associated with [Your Application Name] are owned by or licensed to us and are protected by copyright and other intellectual property laws.',
      '4.2. You are granted a limited, non-exclusive, non-transferable license to access and use our application for your personal use only.',
    ],
  },
  {
    id: '5',
    title: 'Disclaimer of Warranties',
    content: [
      '5.1. Our application is provided on an "as-is" and "as available" basis. We make no warranties or representations about the accuracy or completeness of the content provided through our application.',
      '5.2. We do not warrant that our application will be available uninterrupted or error-free, that defects will be corrected, or that our application is free of viruses or other harmful components.',
    ],
  },
  {
    id: '6',
    title: 'Limitation of Liability',
    content: [
      '6.1. To the fullest extent permitted by applicable law, we shall not be liable for any indirect, incidental, special, consequential, or punitive damages, or any loss of profits or revenues, whether incurred directly or indirectly, or any loss of data, use, goodwill, or other intangible losses, resulting from (a) your access to or use of or inability to access or use our application; (b) any conduct or content of any third party on our application.',
    ],
  },
  {
    id: '7',
    title: 'Governing Law',
    content: [
      '7.1. These terms of use shall be governed by and construed in accordance with the laws of [Your Jurisdiction], without regard to its conflict of law principles.',
    ],
  },
  {
    id: '8',
    title: 'Changes to Terms of Use',
    content: [
      '8.1. We reserve the right to modify or update these terms of use at any time without prior notice. Your continued use of our application after any such changes constitutes your acceptance of the new terms of use.',
    ],
  },
  {
    id: '9',
    title: 'Contact Us',
    content: [
      '9.1. If you have any questions about these terms of use, please contact us at [Your Contact Information].',
    ],
  },
];

const TermsOfUseScreen = () => {
  const currentYear = new Date().getFullYear(); // Get the current year
  const {t} = useTranslation(); // Hook for translation
  // Function to render each term item
  const renderItem = ({item}: {item: TermItem}) => (
    <View className="mb-5">
      {/* Render the title of the section */}
      <Text className="text-base font-bold mb-2">{item.title}</Text>
      {/* Render the content of the section */}
      {item.content.map((text: string, index: number) => (
        <Text key={index} className="text-base">
          {text}
        </Text>
      ))}
    </View>
  );

  return (
    <View className="flex-1 bg-primaryWhite px-5">
      {/* FlatList to render the terms of use */}
      <FlatList
        data={data}
        renderItem={renderItem}
        keyExtractor={item => item.id}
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

export default TermsOfUseScreen;
