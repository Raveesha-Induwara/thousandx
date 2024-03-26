import {
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
  Alert,
  ScrollView,
  KeyboardAvoidingView,
  StatusBar,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import AntDesign from 'react-native-vector-icons/AntDesign';
//import Header from '../../components/header/HeaderNav';
import {useNavigation} from '@react-navigation/native';
import ImagePicker from 'react-native-image-crop-picker';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {Colors} from '../../utils/Colors';
import Form from '../../components/form';
import {Header} from '../../components/HeaderNav';
import {SafeAreaView} from 'react-native-safe-area-context';

//Edit Profile Function
const EditProfile = () => {
  const [form] = Form.useForm();
  const [selectedImage, setSelectedImage] = useState(''); // Add state to store the selected image URI

  const [isProfileEnlarged, setProfileEnlarged] = useState(false);
  const navigation = useNavigation();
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

  //-------------------Profile Picture Click Handle-----------------------------------
  const handleProfileClick = () => {
    setProfileEnlarged(!isProfileEnlarged);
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

  return (
    <SafeAreaView className="flex-1 bg-white">
      <StatusBar
        backgroundColor={Colors.PrimaryWhite}
        barStyle={'dark-content'}
      />
      {/* Call the Header component */}
      <Header title="Edit Profile" />
      <KeyboardAvoidingView className="flex-grow">
        <ScrollView
          keyboardShouldPersistTaps={'handled'}
          className="flex-1 bg-white mt-5">
          <View className=" items-center justify-center flex-1">
            {/* Profile picture section */}
            <TouchableOpacity
              onPress={handleProfileClick}
              className="items-center justify-center">
              <Image
                source={{
                  uri: selectedImage || '../../assets/Images/Profile-pic.jpg', //need to set default pic this not work
                }} // Replace with the profile image source
                style={[
                  styles.profilePicture,
                  isProfileEnlarged && styles.enlargedProfile,
                ]}
              />
              {isProfileEnlarged && (
                <TouchableOpacity
                  className="absolute bottom-0 right-0 p-2.5 bg-blue-900 rounded-lg"
                  onPress={() => handleSelectImage()}>
                  <AntDesign
                    name="edit"
                    size={18}
                    // Inline Css added Unable to add Tailwind Css
                    // eslint-disable-next-line react-native/no-inline-styles
                    style={{
                      width: 18,
                      height: 18,
                      color: Colors.PrimaryWhite,
                      alignContent: 'center',
                    }}
                  />
                </TouchableOpacity>
              )}
            </TouchableOpacity>
            <Text />
          </View>

          {/* ----------------------------------------------------------------- */}

          {/* User input fields */}

          <View className="flex-1  content-center px-7">
            <Form form={form}>
              <Form.Items
                className="bg-primaryYellow"
                schema={[
                  {
                    id: 'name',
                    type: 'email',
                    name: 'Name',
                    props: {placeholder: 'Name'},
                    options: {
                      rules: [{required: true, message: 'Name is required'}],
                    },
                  },
                  {
                    id: 'username',
                    type: 'email',
                    name: 'Email',
                    props: {placeholder: 'Email address'},
                    options: {
                      rules: [
                        {required: true, message: 'Email is required'},
                        {
                          type: 'email',
                          message: 'Should be a valid email',
                        },
                      ],
                    },
                  },
                  {
                    id: 'current mobile ',
                    type: 'phone',
                    name: 'Current Mobile Number',
                    props: {placeholder: 'Current Mobile Number'},
                    options: {
                      rules: [
                        {
                          required: true,
                          message: 'Current Mobile Number is required',
                        },
                      ],
                    },
                  },
                  {
                    id: 'new mobile',
                    type: 'phone',
                    name: 'New Mobile Number',
                    props: {placeholder: 'New Mobile Number'},
                    options: {
                      rules: [
                        {
                          required: true,
                          message: 'New Mobile Number is required',
                        },
                      ],
                    },
                  },
                ]}
              />
            </Form>
          </View>
          <View className="flex-0.2 bg-white pt-8 px-12 ">
            {/* Save Changes Button */}
            <TouchableOpacity
              className="bg-secondaryBlue rounded-full p-3 items-center"
              onPress={() => form.submit()}>
              <Text className="text-white font-bold text-base">
                Save Changes
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

//-------------------Style Sheet----------------------------
const styles = StyleSheet.create({
  //--------------Profile Picture --------------------------
  profilePicture: {
    width: 120,
    height: 120,
    borderRadius: 60,
  },
  enlargedProfile: {
    width: 150,
    height: 150,
    borderRadius: 80,
  },
});

export default EditProfile;
