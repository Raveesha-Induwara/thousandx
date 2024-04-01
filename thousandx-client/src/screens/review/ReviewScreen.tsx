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
            title={'Card Details'}
            onPress={() => {
              // Navigating back
              navigation.goBack();
            }}
          />
          
          {/* <Text>{route.params.username}</Text> */}
          {/* <Text>{route.params.password}</Text> */}
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};
