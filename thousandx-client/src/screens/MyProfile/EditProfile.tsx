import {
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
  TextInput,
  Alert,
} from 'react-native';
import React, {useState} from 'react';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Header from '../../components/Header/HeaderNav';
import {useNavigation} from '@react-navigation/native';
import ImagePicker from 'react-native-image-crop-picker';
import {Colors} from '../../utils/Colors';

//Edit Profile Function
const EditProfile = () => {
  const [fullName, setFullNameValue] = useState(''); // Add state for fullName
  const [phoneNumber, setPhoneNumber] = useState(''); // Add state for phone number
  const [email, setEmail] = useState(''); // Add state for email
  const [dateOfBirth, setDateOfBirth] = useState(''); // Add state for date of birth
  const [selectedImage, setSelectedImage] = useState(''); // Add state to store the selected image URI

  const [isProfileEnlarged, setProfileEnlarged] = useState(false);
  const navigation = useNavigation();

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
      setSelectedImage(image.path); //In the use state add state  to store the selected images
      // Check if an image is selected
      if (!selectedImage) {
        return;
      }
      // Commented out the backend code for demonstration
      // const formData = new FormData();
      // formData.append('profilePhoto', {
      //   uri: selectedImage,
      //   type: 'image/jpeg',
      //   name: 'profilePhoto.jpg',
      // });

      // const response = await fetch('http://localhost:3000/updateProfilePhoto', {
      //   method: 'POST',
      //   body: formData,
      // });

      // Commented out the backend response handling for demonstration
      // const data = await response.json();
      // console.log('Success:', data);

      // Simulate success response (for demonstration)
      console.log('Success: Simulated response');
      Alert.alert('Profile photo updated successfully!');
      // Set the selected image URI
    } catch (error) {
      // Commented out the backend error handling for demonstration
      // console.error('Error:', error);

      // Simulate error response (for demonstration)
      console.error('Error: Simulated error');
      Alert.alert('Error updating profile photo. Please try again.');
      // Handle error if needed
    }
  };

  //-------------------Set the name function---------------------------------------------------
  const handleSetFullName = async () => {
    try {
      //if the full name is compalsory when you are going to change the profile details can add below 4 lines
      if (!fullName) {
        return;
      }
      // Get the current full name value
      const currentFullName = fullName.trim();

      // Check if the length exceeds the maximum limit (e.g., 10 characters)
      if (currentFullName.length > 10) {
        Alert.alert('Name size is too long. Maximum limit is 10 characters.');
        return;
      }

      // Commented out the backend code for demonstration
      // const response = await fetch('http://localhost:3000/setFullName', {
      //   method: 'POST',
      //   headers: {
      //     'Content-Type': 'application/json',
      //   },
      //   body: JSON.stringify({ fullName: currentFullName }),
      // });

      // Commented out the backend response handling for demonstration
      // const data = await response.json();
      // console.log('Success:', data);

      // Simulate success response (for demonstration)
      console.log('Success: Simulated response');
      Alert.alert('Full name set successfully!');
    } catch (error) {
      // Commented out the backend error handling for demonstration
      // console.error('Error:', error);

      // Simulate error response (for demonstration)
      console.error('Error: Simulated error');
      Alert.alert('Error setting full name. Please try again.');
    }
  };
  //-------------------Set the Phone number function-------------------------------------------
  const handleSetPhoneNumber = async () => {
    try {
      // Validate if input is not empty
      if (!phoneNumber) {
        return;
      }

      // Validate if input contains only numbers
      const isValidPhoneNumber = /^\d+$/.test(phoneNumber);
      if (!isValidPhoneNumber) {
        Alert.alert('Invalid phone number. Please enter only numbers.');
        return;
      }

      // Validate if the length does not exceed the maximum limit (e.g., 10 characters)
      if (phoneNumber.length > 10) {
        Alert.alert('Phone number is too long. Maximum limit is 10 digits.');
        return;
      }
      if (phoneNumber.length < 10) {
        Alert.alert('Entered phone number is wrong!');
        return;
      }

      // Commented out the backend code for demonstration
      // const response = await fetch('http://localhost:3000/setPhoneNumber', {
      //   method: 'POST',
      //   headers: {
      //     'Content-Type': 'application/json',
      //   },
      //   body: JSON.stringify({ phoneNumber: phoneNumber }),
      // });

      // Commented out the backend response handling for demonstration
      // const data = await response.json();
      // console.log('Success:', data);

      // Simulate success response (for demonstration)
      console.log('Success: Simulated response');
      Alert.alert('Phone number set successfully!');
    } catch (error) {
      // Commented out the backend error handling for demonstration
      // console.error('Error:', error);

      // Simulate error response (for demonstration)
      console.error('Error: Simulated error');
      Alert.alert('Error setting phone number. Please try again.');
    }
  };
  //-------------------Set the Email function-------------------------------------------------
  const handleSetEmail = async text => {
    try {
      // Validate if input is not empty
      if (!email) {
        return;
      }

      // Validate if input is a correct email address format
      const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      if (!isValidEmail) {
        Alert.alert('Invalid email address. Please enter a valid email.');
        return;
      }

      // Commented out the backend code for demonstration
      // const response = await fetch('http://localhost:3000/setEmail', {
      //   method: 'POST',
      //   headers: {
      //     'Content-Type': 'application/json',
      //   },
      //   body: JSON.stringify({ email: email }),
      // });

      // Commented out the backend response handling for demonstration
      // const data = await response.json();
      // console.log('Success:', data);

      // Simulate success response (for demonstration)
      console.log('Success: Simulated response');
      Alert.alert('Email address set successfully!');
    } catch (error) {
      // Commented out the backend error handling for demonstration
      // console.error('Error:', error);

      // Simulate error response (for demonstration)
      console.error('Error: Simulated error');
      Alert.alert('Error setting email address. Please try again.');
    }
  };
  //------------------Set the Date of birth function------------------------------------------
  const handleSetDateOfBirth = async () => {
    try {
      // Validate if input is not empty
      if (!dateOfBirth) {
        return;
      }

      // Validate if input is in the correct date format (year/month/date)
      const isValidDate = /^\d{4}\/\d{1,2}\/\d{1,2}$/.test(dateOfBirth);
      if (!isValidDate) {
        Alert.alert(
          'Invalid date format. Please enter a valid date (YYYY/MM/DD).',
        );
        return;
      }

      // Commented out the backend code for demonstration
      // const response = await fetch('http://localhost:3000/setDateOfBirth', {
      //   method: 'POST',
      //   headers: {
      //     'Content-Type': 'application/json',
      //   },
      //   body: JSON.stringify({ dateOfBirth: dateOfBirth }),
      // });

      // Commented out the backend response handling for demonstration
      // const data = await response.json();
      // console.log('Success:', data);

      // Simulate success response (for demonstration)
      console.log('Success: Simulated response');
      Alert.alert('Date of birth set successfully!');
    } catch (error) {
      // Commented out the backend error handling for demonstration
      // console.error('Error:', error);

      // Simulate error response (for demonstration)
      console.error('Error: Simulated error');
      Alert.alert('Error setting date of birth. Please try again.');
    }
  };
  //------------------Set the button click function------------------------------------------
  function handleSaveChanges(): void {
    try {
      // Call handleSetFullName when the button is pressed
      handleSetFullName();
      // Call the handleSetPhoneNumber when the button is pressed
      handleSetPhoneNumber();
      // Call the handleSetEmail when the button is pressed
      handleSetEmail();
      // Call the handleSetDateOfBirth when the button is pressed
      handleSetDateOfBirth();
    } catch (error) {
      // Handle error...
      Alert.alert('Error saving changes. Please try again.');
    }
  }

  return (
    <>
      {/*Edit page Header added */}
      <Header
        title={'Edit Profile'}
        onPress={() => {
          // Navigating to EditProfileScreen
          navigation.goBack();
        }}
      />
      <View className="bg-white items-center justify-center flex-0.5">
        {/* Profile picture section */}
        <TouchableOpacity
          onPress={handleProfileClick}
          className="items-center justify-center">
          <Image
            source={require('../MyProfile/Profile-pic.jpg')} // Replace with the profile image source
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
      <View className="flex-0.5 bg-white content-center px-7">
        <TextInput
          className="h-10 flex-1.1 bg-ThirdGrey border-black border rounded-2xl mb-2.5 pl-5"
          placeholder="Full Name"
          onChangeText={text => setFullNameValue(text)}
        />

        <View className="flex-row items-center justify-between px-2.5 h-10 border-black bg-ThirdGrey border mb-2.5 rounded-2xl">
          <TextInput
            className="flex-1"
            placeholder="Date of Birth"
            onChangeText={text => setDateOfBirth(text)}
          />
          <TouchableOpacity onPress={() => console.log('Show Date Picker')}>
            <AntDesign
              name="calendar"
              size={20}
              // Inline Css added Unable to add Tailwind Css
              // eslint-disable-next-line react-native/no-inline-styles
              style={{
                width: 20,
                height: 20,
                color: Colors.PrimaryBlack,
                alignContent: 'center',
              }}
            />
          </TouchableOpacity>
        </View>
        <View className="flex-row items-center justify-between h-10 border-black bg-ThirdGrey border mb-2.5 rounded-2xl px-2">
          <TextInput
            className="flex-1"
            placeholder="Email"
            onChangeText={text => setEmail(text)}
            keyboardType="email-address"
            autoCapitalize="none"
          />

          <TouchableOpacity onPress={() => console.log('Email Added')}>
            <AntDesign
              name="mail"
              size={20}
              // Inline Css added Unable to add Tailwind Css
              // eslint-disable-next-line react-native/no-inline-styles
              style={{
                width: 20,
                height: 20,
                color: Colors.PrimaryBlack,
                alignContent: 'center',
              }}
            />
          </TouchableOpacity>
        </View>

        <TextInput
          className="h-10 bg-ThirdGrey border-black border rounded-2xl mb-2.5 pl-5"
          placeholder="Phone Number"
          onChangeText={text => setPhoneNumber(text)}
          keyboardType="numeric"
        />
      </View>
      <View className="flex-0.2 bg-white pt-8 px-12 ">
        {/* Save Changes Button */}
        <TouchableOpacity
          className="bg-primaryBlue rounded-full p-3 items-center"
          onPress={handleSaveChanges}>
          <Text className="text-white font-bold text-base">Save Changes</Text>
        </TouchableOpacity>
      </View>
    </>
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
