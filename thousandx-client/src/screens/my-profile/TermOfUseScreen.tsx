import React, {useCallback, useState} from 'react';
import {View, FlatList, ActivityIndicator} from 'react-native';
import {Text} from '../../components/rneui';
import {useTranslation} from 'react-i18next';
import {useConnection} from '@sezenta/react-native-connection';
import {useFocusEffect} from '@react-navigation/native';
import {Colors} from '../../utils/Colors';
interface TermItem {
  title: string;
  data: string[];
}

const TermsOfUseScreen = () => {
  const currentYear = new Date().getFullYear(); // Get the current year
  const [data, setData] = useState<TermItem[]>([]); // State to store terms of use data
  const connection = useConnection(); // Custom hook for making API requests
  const [isLoading, setIsLoading] = useState<boolean>(true); // State to manage loading state

  const {t} = useTranslation(); // Hook for translation
  // Function to fetch terms of use data from backend
  const fetchDataFromDB = useCallback(async () => {
    try {
      const res = await connection.get('terms');
      setData(res.data); // Set term of usr data from response
      setIsLoading(false);
    } catch (e) {
      console.log('Error ', e);
      setIsLoading(false);
    }
  }, [connection]);

  // Fetch data from the backend when the component is focused
  useFocusEffect(
    useCallback(() => {
      fetchDataFromDB();
    }, [fetchDataFromDB]), // Dependency on 'fetchDataFromDB' to ensure re-fetch when it changes
  );
  // Render loading indicator while data is being fetched
  if (isLoading) {
    return (
      <View className="flex-1 justify-center bg-primaryWhite">
        <ActivityIndicator size={'large'} color={Colors.PrimaryBlack} />
      </View>
    );
  } else {
    return (
      <View className="flex-1 p-5 bg-primaryWhite">
        {/* FlatList to render terms of use sections */}
        <FlatList
          data={data}
          renderItem={({item}) => (
            <View className="mb-5">
              <Text className="font-semibold mb-2 text-black text-base">
                {t(item.title)}
              </Text>
              {/* Ensure item.text exists and is an array */}
              {item.data.map((line, index) => (
                <Text key={index} className="text-base mb-1">
                  {t(line)} {/* Translate each line of text */}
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
  }
};

export default TermsOfUseScreen;
