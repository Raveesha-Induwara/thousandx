import {
  Keyboard,
  View,
  Dimensions,
  ScrollView,
  Image,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
} from 'react-native';
import React, {useCallback, useEffect, useState} from 'react';
import {Screen, useNav} from '../../navigation/RootNavigation';
import {Button, KeyboardAvoidingView} from '../../components/rneui';
import Form, {setValidationErrors} from '../../components/form';
import {useTranslation} from 'react-i18next';
import {useConnection, useUser} from '@sezenta/react-native-connection';
import ImageUploader from '../../components/upload/ImageUploader';
import Icon from 'react-native-vector-icons/FontAwesome6';
import {Colors} from '../../utils/Colors';

// Get screen dimension
const screenWidth = Dimensions.get('window').width;

// RPW and RPH are functions to set responsive width and height
const RPW = (percentage: number) => {
  return (percentage / 100) * screenWidth;
};

export const EditProfileScreen: Screen<'EditProfile'> = () => {
  const user = useUser();
  const [form] = Form.useForm();
  const {t} = useTranslation();
  const navigation = useNav();
  const connection = useConnection();
  //const [details, setDetails] = useState();
  const [loading, setLoading] = useState<boolean>(false); // Loading state
  const [isLoading, setIsLoading] = useState<boolean>(true); // Loading state for initial data fetch
  const [image, setImage] = useState<string>();

  // Get user details from the database
  useEffect(() => {
    try {
      //Get the current saved profile pic if available
      const res = connection.get(`tasker/${user._id}`);
      res.then(response => {
        const imageURL = response.data.profilePic;
        setImage(imageURL); //set image to the database saved s3 image url
        //etDetails(response.data);
        setIsLoading(false);
        //console.log('---------', details.firstName);
      });
    } catch (e) {
      console.log(e);
    }
  }, [connection, user._id]);

  // Update profile picture URL in the database
  const updateProfilePic = useCallback(
    async (url: string) => {
      try {
        await connection.patch(`tasker/${user._id}`, {
          profilePic: url,
        }); //update the relevant user id profile pic url
      } catch (e) {
        Alert.alert('Not updated');
      } finally {
        console.log('updated');
      }
    },
    [connection, user._id],
  );

  // Upload the select image to S3 bucket
  const selectImage = async () => {
    setLoading(true);
    try {
      const url = await ImageUploader.galleryPick(connection, {
        width: 100,
        height: 100,
      });
      updateProfilePic(url); //update the profile pic url
      setImage(url); //set current profile pic url
    } catch (e) {
      Alert.alert('Error updating profile photo. Please try again.');
      console.log('Error', e);
    } finally {
      setLoading(false);
    }
  };

  // update the user details
  const submit = useCallback(
    async (values: any) => {
      setLoading(true);
      try {
        await connection.patch(`tasker/${user._id}`, {
          firstName: values.firstName,
          lastName: values.lastName,
          email: values.email,
        });
        navigation.goBack();
      } catch (e) {
        if (!setValidationErrors(form, e)) {
          console.error('Error', e);
          Alert.alert('Not updated');
        }
      } finally {
        setLoading(false);
      }
    },
    [connection, form, navigation, user._id],
  );

  // Render loading indicator while initial data is loading
  if (isLoading) {
    return (
      <View className="flex-1 justify-center">
        <ActivityIndicator size={'large'} color={Colors.PrimaryBlack} />
      </View>
    );
  } else {
    return (
      <KeyboardAvoidingView className="flex-0 bg-primaryWhite">
        <ScrollView
          keyboardShouldPersistTaps={'handled'}
          showsVerticalScrollIndicator={false}
          style={{marginHorizontal: RPW(2)}}>
          <View className="mt-6 items-center justify-center flex-1 ">
            {/* Profile picture section */}
            <TouchableOpacity className="items-center justify-center">
              {image !== undefined ? (
                <Image
                  source={{uri: image}}
                  className="w-36 h-36 rounded-full"
                />
              ) : (
                //add a default image for the start
                <Image
                  source={require('../../assets/app-images/emptyProfile.jpg')}
                  className="w-36 h-36 rounded-full"
                />
              )}
              <TouchableOpacity
                className="absolute bottom-0 right-0 p-2.5 bg-secondaryBlue rounded-lg"
                onPress={() => selectImage()}>
                <Icon
                  name="edit"
                  size={18}
                  // eslint-disable-next-line react-native/no-inline-styles
                  style={{
                    width: 18,
                    height: 18,
                    color: Colors.PrimaryWhite,
                    alignContent: 'center',
                  }}
                />
              </TouchableOpacity>
            </TouchableOpacity>
          </View>

          {/* Usr input fields */}
          <View className="mt-3 content-center px-7">
            <Form form={form} onFinish={submit}>
              <Form.Items
                className="bg-primaryYellow"
                schema={[
                  {
                    id: 'firstName',
                    type: 'string',
                    name: t('First Name'),
                    props: {
                      placeholder: t('First Name'),
                    },
                    options: {
                      rules: [
                        {required: true, message: t('First Name is required')},
                      ],
                    },
                  },
                  {
                    id: 'lastName',
                    type: 'string',
                    name: t('Last Name'),
                    props: {placeholder: t('Last Name')},
                    options: {
                      rules: [
                        {required: true, message: t('Last Name is required')},
                      ],
                    },
                  },
                  {
                    id: 'email',
                    type: 'email',
                    name: t('Email'),
                    props: {placeholder: t('Email address')},
                    options: {
                      rules: [
                        {required: false, message: t('Email is required')},
                        {
                          type: 'email',
                          message: t('Should be a valid email'),
                        },
                      ],
                    },
                  },
                  {
                    id: 'city',
                    name: 'Home Town',
                    type: 'enum',
                    props: {type: 'City'},
                  },
                ]}
              />
            </Form>
          </View>

          {/* Button */}
          <View className="mb-8" style={{marginHorizontal: RPW(8)}}>
            <Button
              title={'Save changes'}
              loading={loading}
              secondary
              onPress={() => {
                Keyboard.dismiss();
                form.submit();
              }}
            />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    );
  }
};
