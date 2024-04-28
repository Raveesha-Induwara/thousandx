import React, {useEffect, useState} from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';
import {Button, Text} from '../../components/rneui';
import Icon from 'react-native-vector-icons/FontAwesome'; // Import the icon library
import {useTranslation} from 'react-i18next';
import {Screen} from '../../navigation/RootNavigation';
import {useConnection, useUser} from '@sezenta/react-native-connection';
import {ActivityIndicator} from 'react-native';
import {Colors} from '../../utils/Colors';

interface Item {
  name: string;
  quantity: string;
  price: string;
}

const BookingInvoiceScreen: Screen<'BookingInvoice'> = ({route}) => {
  const {t} = useTranslation();
  const user = useUser();
  // Get current date
  const currentDate = new Date().toLocaleDateString();
  const [invoiceNo, setInvoiceNo] = useState('');
  const [invoice_id, setInvoice_id] = useState(route.params.invoice_id);
  const [items, setItems] = useState<
    {name: string; quantity: string; price: string}[]
  >([]);
  const connection = useConnection();
  const [isLoading, setIsLoading] = useState(true);

  // Function to add an item
  const addItem = () => {
    setItems([...items, {name: '', quantity: '', price: ''}]);
  };

  // Function to remove an item
  const removeItem = (index: number) => {
    const updatedItems = [...items];
    updatedItems.splice(index, 1);
    setItems(updatedItems);
  };

  // Function to update item details
  const updateItem = (index: number, field: keyof Item, value: string) => {
    const updatedItems = [...items];
    updatedItems[index][field] = value;
    setItems(updatedItems);
  };

  //Fetch Invoice Data
  useEffect(() => {
    if (invoice_id) {
      const fetchInvoice = async () => {
        try {
          const invoice = await connection.get(
            `booking/invoice/tasker/${invoice_id}`,
          );
          setItems(invoice.data.items);
          setInvoiceNo(invoice.data.invoiceID);
          setInvoice_id(invoice.data._id);
          setIsLoading(false);
        } catch (e) {
          console.error(e);
          Alert.alert(t('Try Again'), t('Failed to fetch invoice data'));
        }
      };
      fetchInvoice();
    } else {
      setIsLoading(false);
    }
  }, [invoice_id]);

  //update invoice

  const updateInvoice = async () => {
    setIsLoading(true);
    try {
      const updatedInvoice = await connection.patch(
        `booking/invoice/update/${invoice_id}`,
        {
          items: items,
          totalPrice: calculateTotal(),
        },
      );
      setIsLoading(false);
      Alert.alert(t('Invoice Updated'), t('Invoice has been updated'));
      //console.log(updatedInvoice);
    } catch (e) {
      setIsLoading(false);
      console.error(e);
      Alert.alert(t('Try Again'), t('Failed to update invoice'));
    }
  };

  // Function to calculate total price
  const calculateTotal = () => {
    return items
      .reduce(
        (total, item) =>
          total + parseInt(item.quantity, 10) * parseFloat(item.price),
        0,
      )
      .toFixed(2);
  };

  //Function to send invoice
  const sendInvoice = async () => {
    setIsLoading(true);
    try {
      const createdInvoice = await connection.post('booking/invoice/create', {
        bookingID: route.params.booking_id,
        customerID: route.params.customer_id,
        taskerID: user._id,
        totalPrice: calculateTotal(),
        items: items,
      });

      await connection.patch(`bookings/update/${route.params.booking_id}`, {
        invoiceID: createdInvoice.data._id,
      });
      setIsLoading(false);
      setInvoiceNo(createdInvoice.data.invoiceID);
      setInvoice_id(createdInvoice.data._id);
      Alert.alert(
        t('Invoice Sent'),
        t('Invoice has been sent to the customer'),
      );
    } catch (e) {
      setIsLoading(false);
      console.error(e);
      Alert.alert(t('Try Again'), t('Failed to send invoice'));
    }
  };

  //loading view when data set loading
  if (isLoading) {
    return (
      <View className="justify-center flex-1 bg-primaryWhite">
        <ActivityIndicator size={'large'} color={Colors.PrimaryBlue} />
      </View>
    );
  } else {
    return (
      <View className="flex-1 p-5 bg-primaryWhite ">
        <View className="flex-row justify-between mb-5 ">
          <View className="flex-1 ">
            <Text className="font-bold text-black">{t('Invoice Date')}</Text>
            <Text>{currentDate}</Text>
          </View>
          <View className="items-end flex-1 mr-3">
            <Text className="font-bold text-right text-black">
              {t('Invoice No')}
            </Text>
            <Text className="text-right">{invoiceNo}</Text>
          </View>
        </View>

        <ScrollView
          className="mb-5 border-2 border-gray-300 rounded"
          showsVerticalScrollIndicator={false}>
          <View className="flex-row items-center justify-between p-2 border-b-2 border-b-gray-200">
            <Text className="flex-1 font-semibold text-black">
              {t('Item Name')}
            </Text>
            <Text className="flex-1 font-semibold text-black">
              {t('Quantity')}
            </Text>
            <Text className="flex-1 font-semibold text-black">
              {t('Unit Price')}
            </Text>
          </View>

          {items.map((item, index) => (
            <View
              key={index}
              className="flex-row items-center justify-between p-2 border-b-2 border-b-gray-200">
              <TextInput
                className="flex-1 p-2 ml-2 text-black border-2 border-gray-200 rounded"
                value={item.name}
                onChangeText={text => updateItem(index, 'name', text)}
              />
              <TextInput
                className="flex-1 p-2 ml-2 text-black border-2 border-gray-200 rounded"
                value={item.quantity}
                onChangeText={text => updateItem(index, 'quantity', text)}
                keyboardType="numeric"
              />
              <TextInput
                className="flex-1 p-2 ml-2 text-black border-2 border-gray-200 rounded"
                value={item.price}
                onChangeText={text => updateItem(index, 'price', text)}
                keyboardType="numeric"
              />
              <TouchableOpacity
                onPress={() => removeItem(index)}
                className="p-2 ml-2 rounded-sm bg-primaryWhite">
                <Text>
                  <Icon name="times" size={20} color="black" />
                </Text>
              </TouchableOpacity>
            </View>
          ))}
        </ScrollView>

        <View className="flex-row items-center justify-between mb-4 mr-2">
          {/* <TouchableOpacity
          onPress={addItem}
          className="items-center w-1/2 p-2 mr-2 bg-blue-500 rounded">
          <Text className="text-black">{t('Add Item')}</Text>
        </TouchableOpacity> */}
          <Button title={t('Add Item')} onPress={addItem} />

          <View className="items-end flex-1">
            <Text className="font-bold text-black">{t('TOTAL')}</Text>
            <Text className="mt-1 text-lg text-black">
              {t('Rs')} {calculateTotal()}
            </Text>
          </View>
        </View>

        <View className="flex-row mb-2 ">
          {invoiceNo ? (
            <View className="flex-1">
              <Button
                title={t('Update Invoice')}
                secondary
                onPress={updateInvoice}
              />
            </View>
          ) : (
            <View className="flex-1">
              <Button
                title={t('Send Invoice')}
                secondary
                onPress={sendInvoice}
              />
            </View>
          )}
        </View>
      </View>
    );
  }
};

export default BookingInvoiceScreen;
