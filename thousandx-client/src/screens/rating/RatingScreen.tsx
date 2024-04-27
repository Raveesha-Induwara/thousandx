import React, {useCallback, useState} from 'react';
import {View, TextInput, Keyboard, Alert} from 'react-native';
import StarRating from 'react-native-star-rating'; // Assuming you have a star rating component library
import {Button} from '../../components/rneui';
import {Text} from '../../components/rneui';
import {useConnection, useUser} from '@sezenta/react-native-connection';
import {useNavigation} from '@react-navigation/native';
import {Screen} from '../../navigation/RootNavigation';
import {useTranslation} from 'react-i18next';

export const RatingScreen: Screen<'RatingScreen'> = ({route}) => {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [loading, setLoading] = useState<boolean>(false);
  const connection = useConnection();
  const navigation = useNavigation();
  const user = useUser(); // Identify the current user
  const {t} = useTranslation(); // Language change
  // Function to handle rating change
  const handleRatingChange = (newRating: number) => {
    setRating(newRating);
  };
  // Function to handle comment change
  const handleCommentChange = (text: string) => {
    setComment(text);
  };
  const handleSubmit = useCallback(async () => {
    setLoading(true);
    try {
      // Prepare request body
      const requestBody = JSON.stringify({
        taskerID: route.params.taskerId,
        bookingID: route.params.bookingId,
        clientID: user._id,
        comment: comment,
        rate: rating.toString(),
        date: new Date().toLocaleDateString(),
      });
      // Make POST request to submit review
      await connection.post('reviews', requestBody, {
        headers: {
          'Content-Type': 'application/json',
        },
      });
      // Navigate back after successful submission
      navigation.goBack();
    } catch (error) {
      // Alert user if submission fails
      Alert.alert('Error', 'Failed to submit rating and comment');
      console.error('Error:', error);
    } finally {
      // Set loading to false and reset rating and comment fields
      setLoading(false);
      setRating(0);
      setComment('');
    }
  }, [
    route.params.taskerId,
    route.params.bookingId,
    user._id,
    comment,
    rating,
    connection,
    navigation,
  ]);

  return (
    <View className="flex-1 items-center bg-primaryWhite p-5 pt-20">
      {/* Star rating section */}
      <View className="mb-7 mr-32">
        <Text className="text-black mb-1">{t('Rate the service:')}</Text>
        <StarRating
          maxStars={5}
          rating={rating}
          selectedStar={(selectedRating: number) =>
            handleRatingChange(selectedRating)
          }
          fullStarColor="yellow" // Set star color to yellow
        />
      </View>
      {/* Comment input section */}
      <View className="mb-5">
        <Text className="text-black mb-1">{t('Leave a comment:')}</Text>
        <TextInput
          className="border-2 border-gray-400 h-36 w-80 align-text-top"
          multiline
          numberOfLines={5}
          value={comment}
          onChangeText={text => handleCommentChange(text)}
          placeholder={t('Type the comment')}
        />
      </View>
      {/* Submit button section */}
      <View className="absolute bottom-5 w-full">
        <Button
          title={t('Submit Rating & Comment')}
          loading={loading}
          secondary
          onPress={() => {
            handleSubmit(); // Call handleSubmit function
            Keyboard.dismiss(); // Hide keyboard when pressing the button
          }}
          disabled={rating === 0 || comment === ''} // Disable the button if no rating is given
        />
      </View>
    </View>
  );
};
