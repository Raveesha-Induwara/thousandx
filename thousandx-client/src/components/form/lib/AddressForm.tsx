import React, {useState, useEffect} from 'react';
import {View, Text, TextInput, TouchableOpacity, Modal} from 'react-native';
// Define an interface for the Address object
export interface Address {
  houseNumber: string;
  laneName: string;
  town: string;
  province: string;
}
// Define an interface for the AddressFormProps
interface AddressFormProps {
  onSubmit: (address: Address) => void; // A function to handle form submission
  onClose: () => void; // A function to handle modal closure
  initialValues?: Address | null; // Optional initial values for the form fields
}

// Define an AddressForm component as a functional component
const AddressForm: React.FC<AddressFormProps> = ({
  onSubmit,
  onClose,
  initialValues,
}) => {
  // Initialize state variables for address fields
  const [houseNumber, setHouseNumber] = useState('');
  const [laneName, setLaneName] = useState('');
  const [town, setTown] = useState('');
  const [province, setProvince] = useState('');
  // Initialize state for validation errors
  const [validationErrors, setValidationErrors] = useState<Address>({
    houseNumber: '',
    laneName: '',
    town: '',
    province: '',
  });
  // Set initial values if provided
  useEffect(() => {
    if (initialValues) {
      setHouseNumber(initialValues.houseNumber || '');
      setLaneName(initialValues.laneName || '');
      setTown(initialValues.town || '');
      setProvince(initialValues.province || '');
    }
  }, [initialValues]);
  // Handle form submission
  const handleSubmit = () => {
    // Validation: Check if required fields are filled
    const errors: Partial<Address> = {};
    if (!houseNumber.trim()) {
      errors.houseNumber = 'House number is required';
    }
    if (!laneName.trim()) {
      errors.laneName = 'Lane name is required';
    }
    if (!town.trim()) {
      errors.town = 'Town is required';
    }
    if (!province.trim()) {
      errors.province = 'Province is required';
    }

    // If there are validation errors, update the state and return
    if (Object.keys(errors).length > 0) {
      setValidationErrors(errors as Address);
      return;
    }
    // Construct the updated address object
    const updatedAddress = {
      houseNumber,
      laneName,
      town,
      province,
    };
    // Call the onSubmit function with the updated address
    onSubmit(updatedAddress);
  };

  return (
    <Modal transparent={true} animationType="slide">
      {/* The Modal component provides a modal overlay */}
      <View className="flex-1 justify-center items-center bg-transparent ">
        <View className="w-3/4 bg-white p-5 rounded-lg items-center">
          <Text className="mb-1 self-start text-base">House Number:</Text>
          <TextInput
            className="h-10 w-full border-2 mb-2 p-2 rounded-md border-gray-300"
            value={houseNumber}
            onChangeText={text => {
              // Update the houseNumber state with the entered text
              setHouseNumber(text);
              // Clear any previous validation error for houseNumber
              setValidationErrors({
                ...validationErrors,
                houseNumber: '',
              });
            }}
            placeholder="Enter house number"
          />
          {validationErrors.houseNumber ? (
            <Text className="text-red-700 mb-1 self-start">
              {validationErrors.houseNumber}
            </Text>
          ) : null}

          <Text className="mb-1 self-start text-base">Lane Name:</Text>
          <TextInput
            className="h-10 w-full border-2 mb-2 p-2 rounded-md border-gray-300"
            value={laneName}
            onChangeText={text => {
              // Update the LaneName state with the entered text
              setLaneName(text);
              // Clear any previous validation error for LaneName
              setValidationErrors({
                ...validationErrors,
                laneName: '',
              });
            }}
            placeholder="Enter lane name"
          />
          {validationErrors.laneName ? (
            <Text className="text-red-700 mb-1 self-start">
              {validationErrors.laneName}
            </Text>
          ) : null}

          <Text className="mb-1 self-start text-base">Town:</Text>
          <TextInput
            className="h-10 w-full border-2 mb-2 p-2 rounded-md border-gray-300"
            value={town}
            onChangeText={text => {
              // Update the setTown state with the entered text
              setTown(text);
              // Clear any previous validation error for setTown
              setValidationErrors({
                ...validationErrors,
                town: '',
              });
            }}
            placeholder="Enter town"
          />
          {validationErrors.town ? (
            <Text className="text-red-700 mb-1 self-start">
              {validationErrors.town}
            </Text>
          ) : null}

          <Text className="mb-1 self-start text-base">Province:</Text>
          <TextInput
            className="h-10 w-full border-2 mb-2 p-2 rounded-md border-gray-300"
            value={province}
            onChangeText={text => {
              // Update the setProvince state with the entered text
              setProvince(text);
              // Clear any previous validation error for setProvince
              setValidationErrors({
                ...validationErrors,
                province: '',
              });
            }}
            placeholder="Enter province"
          />
          {validationErrors.province ? (
            <Text className="text-red-700 mb-1 self-start">
              {validationErrors.province}
            </Text>
          ) : null}

          {/* Submit button */}
          <TouchableOpacity
            className="bg-primaryBlue p-2 rounded-md mt-2 w-full items-center"
            onPress={handleSubmit}>
            <Text className="text-white font-bold">Submit</Text>
          </TouchableOpacity>

          {/* Close button */}
          <TouchableOpacity
            className="bg-primaryBlue p-2 rounded-md mt-2 w-full items-center"
            onPress={onClose}>
            <Text className="text-white font-bold">Close</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

export default AddressForm;
