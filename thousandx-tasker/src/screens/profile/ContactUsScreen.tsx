import React from 'react';
import {View, FlatList} from 'react-native';
import {Text} from '../../components/rneui';
import {useTranslation} from 'react-i18next';
import {data} from '../../data/ContactUs';
interface ContactItem {
  id: string;
  title: string;
  content: string[];
}

export const ContactUsScreen = () => {
  const currentYear = new Date().getFullYear(); // Get the current year
  const {t} = useTranslation(); // Hook for translation
  const TermOfUse = data;
  // Function to render each term item
  const renderItem = ({item}: {item: ContactItem}) => (
    <View className="mb-5">

      {/* Render the title of the section */}
      <Text className="text-base font-bold mb-2">{t(item.title)}</Text>

      {/* Render the content of the section */}
      {item.content.map((text: string, index: number) => (
        <Text key={index} className="text-base">
          {t(text)}
        </Text>
      ))}
    </View>
  );

  return (
    <View className="flex-1 bg-primaryWhite px-5 py-10">
      {/* FlatList to render the terms of use */}
      <FlatList
        data={TermOfUse}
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

// export default ContactUsScreen;