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
import {KeyboardAvoidingView, Text} from '../../components/rneui';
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
    <SafeAreaView className="flex-1">
    
        <View className="flex-1 p-8 pb-0 pt-0 flex items-center bg-white h-full">
          {/* Header */}
          {/* <Header
            title={'Card Details'}
            onPress={() => {
              // Navigating back
              navigation.goBack();
            }}
          /> */}
          <Header backgroundColor='yellow' ></Header>
          
          {/* <Text>{route.params.username}</Text> */}
          {/* <Text>{route.params.password}</Text> */}
        </View>
        {/* Top Tab Navigator */}
        <View className="flex-1 -mt-10 mb-10">
          <Tab.Navigator
            initialRouteName="About"
            screenOptions={{
              tabBarActiveTintColor: Colors.PrimaryBlue,
              tabBarContentContainerStyle: {flexBasis: 1},
              // tabBarShowLabel: false,
              tabBarLabelStyle: {
                //color: Colors.PrimaryBlack,
                //fontFamily: FontFamily,
                fontSize: 16,
                letterSpacing: 0.5,
                fontWeight: 'bold',
                textTransform: 'none',
              },
              
              tabBarInactiveTintColor: Colors.PrimaryBlack,
              tabBarStyle: {
                marginTop: 100,
                elevation: 0,
                backgroundColor: Colors.PrimaryLightGrey,
                shadowColor: Colors.PrimaryWhite,
                //marginHorizontal: 20,
                //borderRadius: 25,
                //marginHorizontal: 10,
              },
              tabBarItemStyle: {},
              //tabBarGap: 1,
              tabBarIndicatorStyle: {height: 1},
              tabBarPressColor: Colors.PrimaryLightGrey,
              tabBarPressOpacity: 0.2,
            }}>
            <Tab.Screen
                name="About"
                component={About}
                options={{
                  tabBarLabel: 'About',
                }}
              
              />
              <Tab.Screen name="Reviews" component={Reviews} />
          </Tab.Navigator>
        </View>
        </SafeAreaView>
      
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