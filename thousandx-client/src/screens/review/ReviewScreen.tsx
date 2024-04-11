import {RootStackParamList, Screen, useNav} from '../../navigation/RootNavigation';
import {
  Dimensions,
  Keyboard,
  Pressable,
  ScrollView,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import {KeyboardAvoidingView, Text, ListItem, ListItemContent, ListItemTitle } from '../../components/rneui';
import React, {useState} from 'react';
import {useTranslation} from 'react-i18next';
// import Header from '../../components/header/HeaderJiyath';
import { Header } from '@rneui/themed';
import Icon from 'react-native-vector-icons/FontAwesome6';
import {Colors} from '../../utils/Colors';
import OrdersInfo from '../../data/OrderInfo';
import {invoiceData} from '../../data/InvoiceData';
import FontAwesomeIcon from 'react-native-vector-icons/FontAwesome6';
import {createMaterialTopTabNavigator} from '@react-navigation/material-top-tabs';
import { SafeAreaView } from 'react-native-safe-area-context';
import {createNativeStackNavigator} from '@react-navigation/native-stack';

const Tab = createMaterialTopTabNavigator();
const Stack = createNativeStackNavigator<RootStackParamList>();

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
      </ScrollView>
    </KeyboardAvoidingView>
      
  );
};


const About = () => {
  return (
    <View >
        <Text>About</Text>
      </View>
  );
};

const Reviews = () => {
  return (
    <View>
        <Text>Review</Text>
      </View>
  );
};