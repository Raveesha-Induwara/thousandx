import React, {useCallback, useState} from 'react';
import {View, TextInput, Keyboard, Alert, Dimensions} from 'react-native';
import StarRating from 'react-native-star-rating';
import {Button} from '../../components/rneui';
import {Text} from '../../components/rneui';
import {useConnection, useUser} from '@sezenta/react-native-connection';
import {useNavigation} from '@react-navigation/native';
import {Screen} from '../../navigation/RootNavigation';
import {useTranslation} from 'react-i18next';
import {Colors} from '../../utils/Colors';

// Get screen dimension
const screenWidth = Dimensions.get('window').width;
const RPW = (percentage: number) => {
  return (percentage / 100) * screenWidth;
};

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
        rate: rating,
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
    <View
      className="flex-1 bg-primaryWhite pt-10"
      style={{paddingHorizontal: RPW(6)}}>
      {/* Star rating section */}
      <View className="mb-10">
        <Text className="text-black mb-3">{t('Rate the service:')}</Text>
        <StarRating
          maxStars={5}
          containerStyle={{maxWidth: RPW(60)}}
          rating={rating}
          selectedStar={(selectedRating: number) =>
            handleRatingChange(selectedRating)
          }
          fullStarColor={Colors.PrimaryYellow} // Set star color to yellow
        />
      </View>
      {/* Comment input section */}
      <View className="mb-5">
        <Text className="text-black mb-3">{t('Leave a comment:')}</Text>
        <TextInput
          className="border-2 border-gray-400 align-text-top"
          multiline
          numberOfLines={6}
          value={comment}
          onChangeText={text => handleCommentChange(text)}
          placeholder={t('Type the comment')}
        />
      </View>
      {/* Submit button section */}
      <View
        className="absolute bottom-5 w-full"
        style={{marginHorizontal: RPW(6)}}>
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
