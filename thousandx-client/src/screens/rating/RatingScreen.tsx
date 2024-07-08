import React, {useCallback, useState} from 'react';
import {View, TextInput, Keyboard, Alert, Image} from 'react-native';
import StarRating from 'react-native-star-rating'; // Assuming you have a star rating component library
import {Button} from '../../components/rneui';
import {Text} from '../../components/rneui';
import {useConnection, useUser} from '@sezenta/react-native-connection';
import {useFocusEffect, useNavigation} from '@react-navigation/native';
import {Screen} from '../../navigation/RootNavigation';
import {useTranslation} from 'react-i18next';
import {Colors} from '../../utils/Colors';

export const RatingScreen: Screen<'RatingScreen'> = ({route}) => {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [tasker, setTasker] = useState<any>({});
  const [isloading, setLoading] = useState<boolean>(true);
  const connection = useConnection();
  const navigation = useNavigation();
  const user = useUser();
  const {t} = useTranslation();

  // Function to handle rating change
  const handleRatingChange = (newRating: number) => {
    setRating(newRating);
  };
  // Function to handle comment change
  const handleCommentChange = (text: string) => {
    setComment(text);
  };

  //Fetch tasker data

  useFocusEffect(
    useCallback(() => {
      const fetchData = async () => {
        setLoading(true);
        try {
          const res = await connection.get(
            `tasker/personal_details/${route.params.taskerId}`,
          );
          setTasker(res.data);
          setLoading(false);
        } catch (error) {
          console.log('Error', error);
          Alert.alert(t('Error'), t('something went wrong'));
        } finally {
          const review = await connection.get(
            `reviews/booking/${route.params.bookingId}`,
          );
          if (review.data.length > 0) {
            setRating(review.data[0].rate);
            setComment(review.data[0].comment);
          }
        }
      };
      fetchData();
    }, [connection, route.params.bookingId, route.params.taskerId, t]),
  );

  //send notification function
  const sendNotification = useCallback(
    async (message: string) => {
      try {
        const res3 = await connection.get(
          `notification/fcm-token/${route.params.taskerId}`,
        );
        const token = res3.data[0].tokens;
        await connection.post('notification/send/', {
          token,
          message,
        });
        await connection.post(
          'notification/notification-tasker/',
          JSON.stringify({
            taskerID: route.params.taskerId,
            notification: message,
          }),
        );
      } catch (e) {
        console.log('Error ', e);
      }
    },
    [connection, route.params.taskerId],
  );

  // Function to handle submit button press
  const handleSubmit = useCallback(async () => {
    console.log('Rating:', rating);
    setLoading(true);
    try {
      // Prepare request body
      const requestBody = JSON.stringify({
        taskerID: route.params.taskerId,
        bookingID: route.params.bookingId,
        clientID: user._id,
        comment: comment,
        rate: rating,
        //date: new Date().toLocaleDateString(),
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
      return;
    } finally {
      // Set loading to false and reset rating and comment fields
      setLoading(false);
      setRating(0);
      setComment('');
      const message = `You have received a new review from ${user.firstName} ${user.lastName}`;
      sendNotification(message);
    }
  }, [
    rating,
    route.params.taskerId,
    route.params.bookingId,
    user._id,
    user.firstName,
    user.lastName,
    comment,
    connection,
    navigation,
    sendNotification,
  ]);

  return (
    <View className="items-center justify-center flex-1 bg-primaryWhite">
      {/* Tasker Profile picture */}
      <View className="items-center justify-center w-5/12 h-auto p-2 mb-1 rounded-full aspect-square">
        {tasker.profilePic == null ? (
          <Image
            source={require('../../assets/app-images/emptyProfile.jpg')}
            className="w-20 h-20 rounded-full"
            style={{width: '100%', height: '100%', borderRadius: 100}}
          />
        ) : (
          <Image
            source={{uri: tasker.profilePic}}
            className="w-20 h-20 rounded-full"
            style={{width: '100%', height: '100%', borderRadius: 100}}
          />
        )}
      </View>
      {/* Star rating section */}
      <View className="items-center justify-center ">
        <Text className="mt-1 text-base font-semibold text-secondaryBlack">
          {tasker.firstName} {tasker.lastName}
        </Text>
        <Text className="mb-1 text-sm text-primaryGrey">
          {t('Let`s rate your service provider')}
        </Text>
        <View className="my-1">
          <StarRating
            starSize={30}
            maxStars={5}
            rating={rating}
            selectedStar={(selectedRating: number) =>
              handleRatingChange(selectedRating)
            }
            fullStarColor={Colors.PrimaryYellow}
            starStyle={{marginHorizontal: 10}}
          />
        </View>
      </View>
      {/* Comment input section */}
      <View className="items-center justify-start w-full my-1 h-1/6">
        <TextInput
          className="w-4/5 h-full border-2 border-gray-300 rounded-md"
          textAlignVertical="top"
          multiline
          numberOfLines={5}
          value={comment}
          onChangeText={text => handleCommentChange(text)}
          placeholder={t('Tell people about your service provider')}
        />
      </View>
      {/* Submit button section */}
      <View className="w-4/5 my-2 rounded-md">
        <Button
          title={t('Submit')}
          loading={isloading}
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
