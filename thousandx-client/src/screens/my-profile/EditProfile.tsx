import {
  Text,
  View,
  Image,
  TouchableOpacity,
  Alert,
  ScrollView,
  KeyboardAvoidingView,
  Keyboard,
  Dimensions,
  StatusBar,
} from 'react-native';
import React, {useCallback, useEffect, useState} from 'react';
import AntDesign from 'react-native-vector-icons/AntDesign';
//import Header from '../../components/header/HeaderNav';
import {useNavigation} from '@react-navigation/native';
import ImagePicker from 'react-native-image-crop-picker';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Form, {setValidationErrors} from '../../components/form';
import {Button} from '@rneui/themed';
import {useConnection, useUser} from '@sezenta/react-native-connection';
import {Header} from '../../components/HeaderNav';
import {Colors} from '../../utils/Colors';
import {useTranslation} from 'react-i18next';

// Get screen dimension
const screenWidth = Dimensions.get('window').width;

// RPW and RPH are functions to set responsive width and height
const RPW = (percentage: number) => {
  return (percentage / 100) * screenWidth;
};

//Edit Profile Function
export const EditProfile = () => {
  const [form] = Form.useForm();
  const [selectedImage, setSelectedImage] = useState(''); // Add state to store the selected image URI
  const [loading, setLoading] = useState<boolean>(false);
  const connection = useConnection();
  const user = useUser();
  const navigation = useNavigation();
  const {t} = useTranslation();

  useEffect(() => {
    // Load the previously selected image from local storage when the component mounts
    loadSelectedImage();
  }, []);

  const loadSelectedImage = async () => {
    try {
      const storedImage = await AsyncStorage.getItem('selectedImage');
      if (storedImage) {
        setSelectedImage(storedImage);
      }
    } catch (error) {
      console.error('Error loading selected image:', error);
    }
  };

  // Function to handle image selection
  const handleSelectImage = async () => {
    try {
      const image = await ImagePicker.openPicker({
        width: 300,
        height: 400,
        cropping: true,
      });

      // Save the selected image URI in local storage
      await AsyncStorage.setItem('selectedImage', image.path);

      // Set the selected image URI
      setSelectedImage(image.path);

      Alert.alert('Profile photo updated successfully!');
    } catch (error) {
      console.error('Error selecting image:', error);
      Alert.alert('Error updating profile photo. Please try again.');
    }
  };

  // update the user details
  const submit = useCallback(
    async (values: any) => {
      setLoading(true);
      try {
        await connection.patch(`client/${user.phone}`, {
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
    [connection, form, navigation, user.phone],
  );

  return (
    <KeyboardAvoidingView className="flex-1 bg-primaryWhite">
      <StatusBar
        barStyle={'dark-content'}
        backgroundColor={Colors.PrimaryWhite}
      />
      {/* Call the Header component */}
      <View className="mt-5">
        <Header title={t('Edit Profile')} />
      </View>
      <ScrollView
        keyboardShouldPersistTaps={'handled'}
        showsVerticalScrollIndicator={false}
        style={{marginHorizontal: RPW(2)}}>
        <View className=" items-center justify-center flex-1 ">
          {/* Profile picture section */}
          <TouchableOpacity className="items-center justify-center">
            <Image
              source={{
                uri: selectedImage || '../../assets/Images/Profile-pic.jpg', //need to set default pic this not work
              }} // Replace with the profile image source
              className="w-36 h-36 rounded-full "
            />
            <TouchableOpacity
              className="absolute bottom-0 right-0 p-2.5 bg-secondaryBlue rounded-lg"
              onPress={() => handleSelectImage()}>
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
          <Text />
        </View>

        {/* User input fields */}
        <View className="content-center px-7">
          <Form form={form} onFinish={submit}>
            <Form.Items
              className="bg-primaryYellow"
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
      <View className="mb-8">
        <Button
          loading={loading}
          title={t('Save changes')}
          buttonStyle={{
            backgroundColor: Colors.SecondaryBlue,
            marginHorizontal: RPW(8),
          }}
          onPress={() => {
            Keyboard.dismiss();
            form.submit();
          }}
        />
      </View>
    </KeyboardAvoidingView>
  );
};
