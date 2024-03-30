import {Screen, useNav} from '../../navigation/RootNavigation';
import {
  Keyboard,
  Pressable,
  ScrollView,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import {KeyboardAvoidingView, Text} from '../../components/rneui';
import React, {useState} from 'react';
import {useTranslation} from 'react-i18next';
import Header from '../../components/header/HeaderJiyath';
import Icon from 'react-native-vector-icons/FontAwesome6';
import {Colors} from '../../utils/Colors';
import OrdersInfo from '../../data/OrderInfo';
import {invoiceData} from '../../data/InvoiceData';
import FontAwesomeIcon from 'react-native-vector-icons/FontAwesome6';

export const ReviewScreen: Screen<'Review'> = ({route}) => {
  const navigation = useNav();
  const [order, setOrder] = useState(OrdersInfo);
  const [invoice, setInvoice] = useState(invoiceData);
  const {t} = useTranslation();

  const [inputText, setInputText] = useState('');

  const handleButtonPress = () => {
    // Close the keyboard if it is open
    Keyboard.dismiss();
    // Perform button action here
    // For example, you can do something with the input text
    console.log('Button Pressed! Input Text:', inputText);
  };
  return (
    <KeyboardAvoidingView>
      <ScrollView
        keyboardShouldPersistTaps={'handled'}
        className="bg-white h-screen">
        <View className="p-8 pb-0 pt-0 flex items-center bg-white h-full">
          {/* Header */}
          <Header
            title={'Completed Order'}
            onPress={() => {
              // Navigating back
              navigation.goBack();
            }}
          />
          <View
            style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
            <TextInput
              style={{
                borderWidth: 1,
                padding: 10,
                marginBottom: 20,
                width: 200,
              }}
              placeholder="Enter text"
              value={inputText}
              onChangeText={setInputText}
            />
            <TouchableOpacity onPress={handleButtonPress}>
              <Text
                style={{padding: 10, backgroundColor: 'blue', color: 'white'}}>
                Press Me
              </Text>
            </TouchableOpacity>
          </View>
          {/* <Text>{route.params.username}</Text> */}
          {/* <Text>{route.params.password}</Text> */}
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};
