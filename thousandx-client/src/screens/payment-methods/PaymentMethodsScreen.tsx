import {Screen, useNav} from '../../navigation/RootNavigation';
import {ScrollView, View} from 'react-native';
import {Button} from '@rneui/themed';
import {KeyboardAvoidingView, Text} from '../../components/rneui';
import React, {useState} from 'react';
import {useTranslation} from 'react-i18next';
import Header from '../../components/Header/HeaderNav';
import {RadioButton} from '../../components/RadioButton';
import {paymentMethodInfo} from '../../data/PaymentMethods';
import {PrimaryButton} from '../../components/PrimaryButton';
import AddNewCardForm from '../../components/form/lib/AddNewCardForm';
import {Colors} from '../../utils/Colors';

// PaymentMethodScreen component
export const PaymentMethodScreen: Screen<'PaymentMethod'> = ({route}) => {
  const navigation = useNav(); // Navigation instance
  const {t} = useTranslation(); // Translation function
  const [isComponentVisible, setIsComponentVisible] = useState(false); // State to manage component visibility

  // Toggle component visibility
  const toggleComponentVisibility = () => {
    setIsComponentVisible(!isComponentVisible); // Toggle the state variable when the button is pressed
  };

  const gotoCompletedOrderScreen = () => {
    navigation.navigate('CompletedOrder');
  };

  return (
    <KeyboardAvoidingView>
      <ScrollView
        keyboardShouldPersistTaps={'handled'}
        className="bg-white h-screen">
        <View className="p-8 pb-0 pt-0 flex justify-start bg-white h-full ">
          {/* Header */}
          <Header
            title={'Payment'}
            onPress={() => {
              // Navigating back
              navigation.goBack();
            }}
          />

          {/* Choose Payment text */}
          <View className="pb-5 pt-5">
            <Text className="text-lg font-semibold">Choose Payment</Text>
          </View>

          {/* Saved Payment Options text */}
          <View className="pb-5 pt-2">
            <Text className="text-base font-semibold">
              Saved Payment Options
            </Text>
          </View>

          {/* Render saved payment options */}
          <View className="bg-primaryLightGrey pt-3 pl-3 flex flex-col divide-y divide-black">
            <View className="flex flex-col divide-y divide-black">
              <RadioButton data={paymentMethodInfo}></RadioButton>
            </View>
          </View>

          {/* Add New Payment Option button */}
          <View>
            <PrimaryButton
              text="Add New Payment Option"
              action={toggleComponentVisibility}
              flag={false}></PrimaryButton>
            {isComponentVisible && (
              <AddNewCardForm onClose={() => {}} onSubmit={() => {}} />
            )}
          </View>

          {/* Confirm button */}
          <View className="pt-48">
            <Button
              buttonStyle={[
                {
                  height: 50,
                  width: 300,
                  marginRight: 50,
                  backgroundColor: Colors.PrimaryBlue,
                },
              ]}
              onPress={gotoCompletedOrderScreen}>
              Confirm Booking
            </Button>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};
