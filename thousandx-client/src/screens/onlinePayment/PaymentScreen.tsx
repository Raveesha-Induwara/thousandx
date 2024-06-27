import {Screen, useNav} from '../../navigation/RootNavigation';
import {Dimensions, View, StatusBar, BackHandler} from 'react-native';
import {Button, Text} from '../../components/rneui';
import React from 'react';
import {useTranslation} from 'react-i18next';
import Icon from 'react-native-vector-icons/FontAwesome6';
import {Colors} from '../../utils/Colors';
import {useFocusEffect} from '@react-navigation/native';
import {useUser, useConnection} from '@sezenta/react-native-connection';
import {useStripe,StripeProvider} from '@stripe/stripe-react-native';

// Get screen dimension
const screenWidth = Dimensions.get('window').width;
const screenHeight = Dimensions.get('window').height;

// RPH and RPW are functions to set responsive width and height
const RPW = (percentage: number) => {
  return (percentage / 100) * screenWidth;
};

const RPH = (percentage: number) => {
  return (percentage / 100) * screenHeight;
};

const STRIPE_KEY =
  'pk_test_51PLrpJBiKjZmQqxgmqxdjJzI0SNxNhAGDZ7O3TPH2tlmcD03LxRatggnK4RSLwXn5wWpr4gqjRrY2a1ad1gOFNag00xJeBxni7';

export const OnlinePayment: Screen<'Payment'> = ({route}) => {
  // const {taskerID, orderID} = route.params;
  const navigation = useNav();
  const {t} = useTranslation();
  const connection = useConnection();
  const user = useUser();
  const {initPaymentSheet, presentPaymentSheet} = useStripe();

  // Back handler function
  // Stop Go to back screen
  const handlerBackPress = () => {
    BackHandler.removeEventListener;
    return true;
  };

  useFocusEffect(() => {
    BackHandler.addEventListener('hardwareBackPress', handlerBackPress);
    return () => {
      BackHandler.removeEventListener('hardwareBackPress', handlerBackPress);
    };
  });

  const onCheckout = async () => {
    try {
      //Create a payment intent
    const response = await connection.post('/payments', {
      amount: 50000, // represented in the lowest denominator of the currency
    });
    console.log(response.data);

    //Initialize the payment sheet
    const initResponse = await initPaymentSheet({
      merchantDisplayName: '1000x',
      paymentIntentClientSecret: response.data.paymentIntent,
    });

    if (initResponse.error) {
      console.log("Init response error", initResponse.error);
      return;
    } else {
      console.log('successful init');
    }

    // Present the payment sheet
    const paymentResponse = await presentPaymentSheet();

    if (paymentResponse.error) {
      console.log('payment response error', paymentResponse.error.message);
    } else {
      console.log('Payment sheet presented successfully');
    }

     // Send payment details to database
     try {
      await connection.post('payments/new-payment/', JSON.stringify({ clientID:user._id, taskerID:'206fee20-3d30-4c0f-9d5c-df8cd4b2ab02', amount:50000}));
    } catch (error) {
      console.log(error)
    }
      
    } catch (error) {
      console.log("create payment intent", error);
    }
  };

  return (
    <StripeProvider publishableKey={STRIPE_KEY}>
      <View className="flex bg-white justify-center h-screen w-screen">
      <Button title={'Checkout'} secondary onPress={onCheckout} />
    </View>
    </StripeProvider>
      
    
  );
};