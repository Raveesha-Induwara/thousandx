import {
  Keyboard,
  View,
  Dimensions,
  ScrollView,
  Image,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
  Text,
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

export const BusinessDetailsScreen: Screen<'BusinessDetails'> = () => {
  const user = useUser();
  const [form] = Form.useForm();
  const {t} = useTranslation();
  const navigation = useNav();
  const connection = useConnection();
  const [loading, setLoading] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [image, setImage] = useState<string>();
  const [details, setDetails] = useState({
    firstName: '',
    businessRegNo: '',
    email: '',
    address: '',
    district: '',
    homeTown: '',
  });

  // Get user details from the database
  useEffect(() => {
    try {
      //Get the current saved profile pic if available
      const res = connection.get(`tasker/business_details/${user._id}`);
      res.then(response => {
        setImage(response.data.profilePic); //set image to the database saved s3 image url
        setDetails(response.data);
        setIsLoading(false);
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
        Alert.alert(t('Not updated'));
      } finally {
        console.log('updated');
      }
    },
    [connection, t, user._id],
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
      Alert.alert(t('Error updating profile photo. Please try again.'));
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
          NIC: values.nic,
          email: values.email,
        });
        navigation.goBack();
      } catch (e) {
        if (!setValidationErrors(form, e)) {
          console.error('Error', e);
          Alert.alert(t('Not updated'));
        }
      } finally {
        setLoading(false);
      }
    },
    [connection, form, navigation, t, user._id],
  );

  // Render loading indicator while initial data is loading
  if (isLoading) {
    return (
      <View className="items-center justify-center flex-1 bg-white">
        <ActivityIndicator size="large" color={Colors.PrimaryBlue} />
        <Text className="mt-2 text-primaryBlue">Loading...</Text>
      </View>
    );
  } else {
    return (
      <ScrollView
        className="flex bg-primaryWhite"
        keyboardShouldPersistTaps={'handled'}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{paddingBottom: RPW(60)}}
        style={{paddingHorizontal: RPW(6)}}>
        <KeyboardAvoidingView>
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
          <View className="my-3 content-center">
            <Form
              form={form}
              initialValues={{
                business_name: details.firstName,
                reg_no: details.businessRegNo,
                email: details.email,
                address: details.address,
                district: details.district,
                city: details.homeTown,
              }}
              onFinish={submit}>
              <Form.Items
                schema={[
                  {
                    id: 'business_name',
                    type: 'string',
                    name: t('Business Name'),
                    props: {
                      placeholder: t('Business Name'),
                    },
                    options: {
                      rules: [
                        {
                          required: true,
                          message: t('Business name is required'),
                        },
                      ],
                    },
                  },
                  {
                    id: 'reg_no',
                    type: 'text',
                    name: t('Business Registration Number'),
                    props: {placeholder: t('Registration No')},
                    options: {
                      rules: [
                        {
                          required: true,
                          message: t(
                            'Business registration number is required',
                          ),
                        },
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
                    id: 'address',
                    type: 'text',
                    name: t('Address'),
                    props: {placeholder: t('Address')},
                    options: {
                      rules: [
                        {required: false, message: t('Address is required')},
                      ],
                    },
                  },
                  {
                    id: 'district',
                    name: t('District'),
                    type: 'enum',
                    props: {type: 'District'},
                    options: {
                      rules: [
                        {required: false, message: t('District is required')},
                      ],
                    },
                  },
                  {
                    id: 'city',
                    name: t('City'),
                    type: 'enum',
                    props: {type: 'City'},
                    // (value: any) => {
                    //   return {
                    //     type: 'City',
                    //     filter: (v: any) => {
                    //       v.district === value.district;
                    //     },
                    //   };
                    // },
                    options: {
                      rules: [
                        {required: false, message: t('City is required')},
                      ],
                    },
                  },
                ]}
              />
            </Form>
          </View>

          {/* Button */}
          <View className="mb-8">
            <Button
              title={t('Save changes')}
              loading={loading}
              secondary
              onPress={() => {
                Keyboard.dismiss();
                form.submit();
              }}
            />
          </View>
        </KeyboardAvoidingView>
      </ScrollView>
    );
  }
};
