import React, {useState, useEffect} from 'react';
import {View, Text, TextInput, TouchableOpacity, Modal} from 'react-native';
// Define an interface for the NewCard object
export interface NewCard {
  cardNumber: string;
  cvv: string;
  nameOnCard: string;
  expiry: string;
}
// Define an interface for the NewCardProps
interface NewCardProps {
  onSubmit: (newCard: NewCard) => void; // A function to handle form submission
  onClose: () => void; // A function to handle modal closure
  initialValues?: NewCard | null; // Optional initial values for the form fields
}

// Define a NewCard component as a functional component
const AddNewCardForm: React.FC<NewCardProps> = ({
  onSubmit,
  onClose,
  initialValues,
}) => {
  // Initialize state variables for address fields
  const [cardNumber, setCardNumber] = useState('');
  const [cvv, setCVV] = useState('');
  const [nameOnCard, setNameOnCard] = useState('');
  const [expiry, setExpiry] = useState('');
  // Initialize state for validation errors
  const [validationErrors, setValidationErrors] = useState<NewCard>({
    cardNumber: '',
    cvv: '',
    nameOnCard: '',
    expiry: '',
  });
  // Set initial values if provided
  useEffect(() => {
    if (initialValues) {
      setCardNumber(initialValues.cardNumber || '');
      setCVV(initialValues.cvv || '');
      setNameOnCard(initialValues.nameOnCard || '');
      setExpiry(initialValues.expiry || '');
    }
  }, [initialValues]);
  // Handle form submission
  const handleSubmit = () => {
    // Validation: Check if required fields are filled
    const errors: Partial<NewCard> = {};
    if (!cardNumber.trim()) {
      errors.cardNumber = 'Card number is required';
    }
    if (!cvv.trim()) {
      errors.cvv = 'CVV is required';
    }
    if (!nameOnCard.trim()) {
      errors.nameOnCard = 'Name is required';
    }
    if (!expiry.trim()) {
      errors.expiry = 'Expiry date is required';
    }

    // If there are validation errors, update the state and return
    if (Object.keys(errors).length > 0) {
      setValidationErrors(errors as NewCard);
      return;
    }
    // Construct the updated new card object
    const updatedAddress = {
      cardNumber,
      cvv,
      nameOnCard,
      expiry,
    };
    // Call the onSubmit function with the updated newCard
    onSubmit(updatedAddress);
  };

  return (
    <Modal transparent={true} animationType="slide">
      {/* The Modal component provides a modal overlay */}
      <View className="items-center justify-center flex-1 bg-transparent ">
        <View className="items-center w-3/4 p-5 bg-white rounded-lg">
          <Text className="self-start mb-1 text-base">Card Number</Text>
          <TextInput
            className="w-full h-10 p-2 mb-2 border-2 border-gray-300 rounded-md"
            value={cardNumber}
            onChangeText={text => {
              // Update the cardNumber state with the entered text
              setCardNumber(text);
              // Clear any previous validation error for cardNumber
              setValidationErrors({
                ...validationErrors,
                cardNumber: '',
              });
            }}
            placeholder="Enter card number"
          />
          {validationErrors.cardNumber ? (
            <Text className="self-start mb-1 text-red-700">
              {validationErrors.cardNumber}
            </Text>
          ) : null}

          <Text className="self-start mb-1 text-base">CVV:</Text>
          <TextInput
            className="w-full h-10 p-2 mb-2 border-2 border-gray-300 rounded-md"
            value={cvv}
            onChangeText={text => {
              // Update the cvv state with the entered text
              setCVV(text);
              // Clear any previous validation error for cvv
              setValidationErrors({
                ...validationErrors,
                cvv: '',
              });
            }}
            placeholder="Enter CVV"
          />
          {validationErrors.cvv ? (
            <Text className="self-start mb-1 text-red-700">
              {validationErrors.cvv}
            </Text>
          ) : null}

          <Text className="self-start mb-1 text-base">Name on Card:</Text>
          <TextInput
            className="w-full h-10 p-2 mb-2 border-2 border-gray-300 rounded-md"
            value={nameOnCard}
            onChangeText={text => {
              // Update the setNameOnCard state with the entered text
              setNameOnCard(text);
              // Clear any previous validation error for setNameOnCard
              setValidationErrors({
                ...validationErrors,
                nameOnCard: '',
              });
            }}
            placeholder="Name on Card"
          />
          {validationErrors.nameOnCard ? (
            <Text className="self-start mb-1 text-red-700">
              {validationErrors.nameOnCard}
            </Text>
          ) : null}

          <Text className="self-start mb-1 text-base">Expiry Date:</Text>
          <TextInput
            className="w-full h-10 p-2 mb-2 border-2 border-gray-300 rounded-md"
            value={expiry}
            onChangeText={text => {
              // Update the setExpiry state with the entered text
              setExpiry(text);
              // Clear any previous validation error for setExpiry
              setValidationErrors({
                ...validationErrors,
                expiry: '',
              });
            }}
            placeholder="Expiry Date"
          />
          {validationErrors.expiry ? (
            <Text className="self-start mb-1 text-red-700">
              {validationErrors.expiry}
            </Text>
          ) : null}

          {/* Submit button */}
          <TouchableOpacity
            className="items-center w-full p-2 mt-2 rounded-md bg-primaryBlue"
            onPress={handleSubmit}>
            <Text className="font-bold text-white">Submit</Text>
          </TouchableOpacity>

          {/* Close button */}
          <TouchableOpacity
            className="items-center w-full p-2 mt-2 rounded-md bg-primaryBlue"
            onPress={onClose}>
            <Text className="font-bold text-white">Close</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

export default AddNewCardForm;
