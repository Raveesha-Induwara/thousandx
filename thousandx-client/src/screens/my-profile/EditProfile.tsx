import {
  View,
  Image,
  TouchableOpacity,
  Alert,
  ScrollView,
  KeyboardAvoidingView,
  Keyboard,
  Dimensions,
  ActivityIndicator,
} from 'react-native';
import React, {useCallback, useEffect, useState} from 'react';
import AntDesign from 'react-native-vector-icons/AntDesign';
import {useNavigation} from '@react-navigation/native';
import Form, {setValidationErrors} from '../../components/form';
import {useConnection, useUser} from '@sezenta/react-native-connection';
import {Colors} from '../../utils/Colors';
import {useTranslation} from 'react-i18next';
import {Button} from '../../components/rneui';
import ImageUploader from '../../components/upload/ImageUploader';

// Get screen dimension
const screenWidth = Dimensions.get('window').width;

// RPW and RPH are functions to set responsive width and height
const RPW = (percentage: number) => {
  return (percentage / 100) * screenWidth;
};

//Edit Profile Function
export const EditProfile = () => {
  const user = useUser(); // Access user data
  const {t} = useTranslation(); // Translation function
  const [form] = Form.useForm(); // Form hook
  const navigation = useNavigation(); // Navigation hook
  const connection = useConnection(); // Connection hook
  const [loading, setLoading] = useState<boolean>(false); // Loading state
  const [isLoading, setIsLoading] = useState<boolean>(true); // Loading state for initial data fetch
  const [image, setImage] = useState<any>(); // State to store user image URL
  const [firstName, setFirstName] = useState<string>();
  const [lastName, setLastName] = useState<string>();
  const [email, setEmail] = useState<string>();

  // Get user details from the database
  useEffect(() => {
    //Get the current saved profile pic if available
    try {
      if (user) {
        const res = connection.get(`client/${user._id}`);
        res.then(response => {
          setImage(response.data.profilePic); //set image to the database saved s3 image url
          setFirstName(response.data.firstName); //set first name to the database saved first name
          setLastName(response.data.lastName); //set last name to the database saved last name
          setEmail(response.data.email); //set email to the database saved email
        });
      }
    } catch (e) {
      console.log(e);
    } finally {
      setIsLoading(false);
    }
  }, [connection, user]);

  // Update profile picture URL in the database
  const updateProfilePic = useCallback(
    async (url: string) => {
      try {
        if (user) {
          await connection.patch(`client/${user.phone}`, {
            profilePic: url,
          }); //update the relevant user id profile pic url
        }
      } catch (e) {
        Alert.alert('Not updated');
      } finally {
        console.log('updated');
      }
    },
    [connection, user],
  );

  // Upload the select image to S3 bucket
  const selectImage = async () => {
    setLoading(true);
    try {
      const url = await ImageUploader.galleryPick(connection, {
        width: 100, // Width for cropping
        height: 100, // Height for cropping
      });
      updateProfilePic(url);
      setImage(url);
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
        if (user) {
          await connection.patch(`client/${user.phone}`, {
            firstName: values.firstName,
            lastName: values.lastName,
            email: values.email,
          });
          navigation.goBack();
        }
      } catch (e) {
        if (!setValidationErrors(form, e)) {
          console.error('Error', e);
          Alert.alert('Not updated');
        }
      } finally {
        setLoading(false);
      }
    },
    [connection, form, navigation, user],
  );

  // Check whether user is already login or not
  const HandleUserLogin = () => {
    Alert.alert(
      'Log into the app first.',
      'Do you wish to register or log in to 1000X?',
      [
        {
          text: 'No',
          onPress: () => null,
          style: 'cancel',
        },
        {
          text: 'Yes',
          onPress: () => navigation.navigate('Welcome'),
        },
      ],
    );
    return true;
  };

  // Render loading indicator while initial data is loading
  if (isLoading) {
    return (
      <View className="justify-center flex-1 bg-white">
        <ActivityIndicator size={'large'} color={Colors.PrimaryBlack} />
      </View>
    );
  } else {
    return (
      // Keyboard avoiding view to handle keyboard visibility
      <KeyboardAvoidingView className="flex-1 bg-primaryWhite">
        <ScrollView
          keyboardShouldPersistTaps={'handled'}
          showsVerticalScrollIndicator={false}
          style={{marginHorizontal: RPW(2)}}>
          <View className="items-center justify-center flex-1 mt-12 ">
            {/* Profile picture section */}
            <TouchableOpacity className="items-center justify-center">
              {image !== undefined ? (
                <Image
                  source={{uri: image}}
                  className="rounded-full w-36 h-36"
                />
              ) : (
                //add a default image for the start
                <Image
                  source={require('../../assets/app-images/emptyProfile.jpg')}
                  className="rounded-full w-36 h-36"
                />
              )}
              <TouchableOpacity
                className="absolute bottom-0 right-0 p-2.5 bg-secondaryBlue rounded-lg"
                onPress={() =>
                  user === undefined ? HandleUserLogin() : selectImage()
                }>
                <AntDesign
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

          {/* User input fields */}
          <View className="content-center px-7">
            <Form
              form={form}
              initialValues={{firstName, lastName, email}}
              onFinish={submit}>
              <Form.Items
                schema={[
                  {
                    id: 'firstName',
                    type: 'string',
                    name: t('First Name'),
                    props: {placeholder: t('First Name')},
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
                ]}
              />
            </Form>
          </View>
        </ScrollView>
        {/* Button */}
        <View className="mb-8" style={{marginHorizontal: RPW(8)}}>
          <Button
            loading={loading}
            title={t('Save changes')}
            secondary
            onPress={() => {
              user === undefined
                ? HandleUserLogin()
                : (Keyboard.dismiss(), form.submit());
            }}
          />
        </View>
      </KeyboardAvoidingView>
    );
  }
};
