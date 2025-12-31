import React, {useState, useCallback} from 'react';
import {
  View,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import {useFocusEffect} from '@react-navigation/native';
import {useConnection} from '@sezenta/react-native-connection';
import {Colors} from '../../utils/Colors';
import {Text} from '../../components/rneui';
import {useTranslation} from 'react-i18next';
// Interface for FAQ item
interface FAQItem {
  question: string;
  answer: string;
}

const FAQScreen = () => {
  const [faqData, setFaqData] = useState<FAQItem[]>([]); // State to store FAQ data
  const {t} = useTranslation();
  const [expandedQuestionIndex, setExpandedQuestionIndex] = useState<
    number | null
  >(null); // State to track expanded question index
  const [arrowRotation, setArrowRotation] = useState<{[key: number]: string}>(
    {},
  ); // State to manage arrow rotation
  const connection = useConnection(); // Custom hook for making API requests
  const [isLoading, setIsLoading] = useState<boolean>(true); // State to manage loading state

  // Function to fetch FAQ data from backend
  const fetchDataFromDB = useCallback(() => {
    try {
      const res = connection.get('questions');
      res.then(response => {
        setFaqData(response.data); // Set FAQ data from response
        setIsLoading(false);
      });
    } catch (e) {
      console.log('Error ', e);
    }
  }, [connection]);

  // Fetch data from the backend when the component is focused
  useFocusEffect(
    useCallback(() => {
      fetchDataFromDB();
    }, [fetchDataFromDB]), // Dependency on 'fetchDataFromDB' to ensure re-fetch when it changes
  );

  // Function to toggle the visibility of the answer for a question
  const toggleQuestion = (index: number) => {
    setExpandedQuestionIndex(prevIndex => (prevIndex === index ? null : index));
    setArrowRotation(prevRotation => ({
      ...prevRotation,
      [index]: prevRotation[index] === '90deg' ? '0deg' : '90deg', // Toggle arrow rotation
    }));
  };
  // Render loading indicator while data is being fetched
  if (isLoading) {
    return (
      <View className="flex-1 justify-center bg-primaryWhite">
        <ActivityIndicator size={'large'} color={Colors.PrimaryBlack} />
      </View>
    );
  } else {
    // Render FAQ items once data is fetched
    return (
      <ScrollView className="flex-1 p-4 bg-primaryWhite">
        {faqData.map((item, index) => (
          <TouchableOpacity
            key={index}
            onPress={() => toggleQuestion(index)}
            activeOpacity={0.8}>
            <View className="border-2 border-gray-500 rounded-lg p-3 mb-4">
              <View className="flex-row items-center mb-2">
                <Text className="text-lg font-medium flex-1 text-black">
                  {t(item.question)}
                </Text>
                {/* Arrow icon for expanding/collapsing */}
                <Icon
                  name="caret-forward"
                  size={24}
                  color="black"
                  style={{
                    transform: [{rotate: arrowRotation[index] || '0deg'}],
                  }}
                />
              </View>
              {/* Answer displayed if the question is expanded */}
              {expandedQuestionIndex === index && (
                <Text className="text-base text-gray-600">
                  {t(item.answer)}
                </Text>
              )}
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    );
  }
};

export default FAQScreen;
