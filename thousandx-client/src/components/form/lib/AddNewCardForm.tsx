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
      <View className="flex-1 justify-center items-center bg-transparent ">
        <View className="w-3/4 bg-white p-5 rounded-lg items-center">
          <Text className="mb-1 self-start text-base">Card Number</Text>
          <TextInput
            className="h-10 w-full border-2 mb-2 p-2 rounded-md border-gray-300"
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
            <Text className="text-red-700 mb-1 self-start">
              {validationErrors.cardNumber}
            </Text>
          ) : null}

          <Text className="mb-1 self-start text-base">CVV:</Text>
          <TextInput
            className="h-10 w-full border-2 mb-2 p-2 rounded-md border-gray-300"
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
            <Text className="text-red-700 mb-1 self-start">
              {validationErrors.cvv}
            </Text>
          ) : null}

          <Text className="mb-1 self-start text-base">Name on Card:</Text>
          <TextInput
            className="h-10 w-full border-2 mb-2 p-2 rounded-md border-gray-300"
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
            <Text className="text-red-700 mb-1 self-start">
              {validationErrors.nameOnCard}
            </Text>
          ) : null}

          <Text className="mb-1 self-start text-base">Expiry Date:</Text>
          <TextInput
            className="h-10 w-full border-2 mb-2 p-2 rounded-md border-gray-300"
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
            <Text className="text-red-700 mb-1 self-start">
              {validationErrors.expiry}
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

export default AddNewCardForm;