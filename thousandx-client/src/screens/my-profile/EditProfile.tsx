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
} from 'react-native';
import React, {useCallback, useEffect, useState} from 'react';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Header from '../../components/Header/HeaderNav';
import {useNavigation} from '@react-navigation/native';
import ImagePicker from 'react-native-image-crop-picker';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Form, {setValidationErrors} from '../../components/form';
import {Button} from '@rneui/themed';
import {useConnection} from '@sezenta/react-native-connection';
import {Colors} from '../../utils/Colors';
import {useTranslation} from 'react-i18next';

//Edit Profile Function
const EditProfile = () => {
  const [form] = Form.useForm();
  const [selectedImage, setSelectedImage] = useState(''); // Add state to store the selected image URI

  const [loading, setLoading] = useState<boolean>(false);
  const connection = useConnection();
  const navigation = useNavigation();
  const {t} = useTranslation();
  // Get screen dimension
  const screenWidth = Dimensions.get('window').width;
  const screenHeight = Dimensions.get('window').height;

  // RPW and RPH are functions to set responsive width and height
  const RPW = (percentage: number) => {
    return (percentage / 100) * screenWidth;
  };
  const RPH = (percentage: number) => {
    return (percentage / 100) * screenHeight;
  };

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
  const submit = useCallback(
    async (values: any) => {
      setLoading(true);
      try {
        await connection.patch('', values); //update the route path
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
    [connection, form, navigation],
  );

  return (
    <KeyboardAvoidingView className="flex-grow bg-white">
      {/*Edit page Header added */}
      <Header
        title={t('Edit Profile')}
        onPress={() => {
          // Navigating to EditProfileScreen
          navigation.goBack();
        }}
      />
      <ScrollView
        keyboardShouldPersistTaps={'handled'}
        className="flex-1 bg-white"
        style={{marginHorizontal: RPW(4), marginVertical: RPH(8)}}>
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
              className="absolute bottom-0 right-0 p-2.5 bg-primaryBlue rounded-lg"
              onPress={() => handleSelectImage()}>
              <AntDesign
                name="edit"
                size={18}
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

        <View className="flex-1  content-center px-7">
          <Form form={form} onFinish={submit}>
            <Form.Items
              className="bg-primaryYellow"
              schema={[
                {
                  id: 'name',
                  type: 'name',
                  name: t('Name'),
                  props: {placeholder: t('Name')},
                  options: {
                    rules: [{required: true, message: t('Name is required')}],
                  },
                },
                {
                  id: 'username',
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
      <View className="flex-0.2 bg-white pt-3 px-12 ">
        {/* Save Changes Button */}
        <Button
          loading={loading}
          buttonStyle={{
            backgroundColor: Colors.PrimaryBlue,
            borderColor: 'transparent',
            borderRadius: 80,
          }}
          title={t('Save changes')}
          onPress={() => {
            Keyboard.dismiss();
            form.submit();
          }}
        />
      </View>
    </KeyboardAvoidingView>
  );
};

export default EditProfile;
