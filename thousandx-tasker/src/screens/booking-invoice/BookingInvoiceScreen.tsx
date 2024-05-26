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
import {Screen, useNav} from '../../navigation/RootNavigation';
import {useConnection, useUser} from '@sezenta/react-native-connection';
import {ActivityIndicator} from 'react-native';
import {Colors} from '../../utils/Colors';

interface Invoice {
  _id: string;
  invoiceID: string;
  bookingID: string;
  customerID: string;
  taskerID: string;
  subTotalPrice: number;
  serviceFee: number;
  promoDiscount: number;
  items: [{itemName: string; quantity: string; unitPrice: string}];
  totalPrice: number;
}

interface Item {
  name: string;
  quantity: string;
  price: string;
}

const BookingInvoiceScreen: Screen<'BookingInvoice'> = ({route}) => {
  const {t} = useTranslation();
  const user = useUser();
  const navigation = useNav();
  // Get current date
  const currentDate = new Date().toLocaleDateString();
  const [Invoice, setInvoice] = useState<Invoice>();
  const [invoice_id, setInvoice_id] = useState(route.params.invoice_id);
  const [items, setItems] = useState<
    {name: string; quantity: string; price: string}[]
  >([]);
  const connection = useConnection();
  const [isLoading, setIsLoading] = useState(true);

  //Fetch Invoice Data
  useEffect(() => {
    if (invoice_id) {
      const fetchInvoice = async () => {
        try {
          const invoice = await connection.get(
            `booking/invoice/tasker/${invoice_id}`,
          );
          setItems(invoice.data.items);
          setInvoice(invoice.data);
          setInvoice_id(invoice.data._id);
          setIsLoading(false);
        } catch (e) {
          console.error(e);
          Alert.alert(t('Try Again'), t('Failed to get invoice data'));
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
      const requestBody = JSON.stringify({
        items: items,
        serviceFee: parseFloat(calculateServiceFee()),
        subTotalPrice: parseFloat(calculateSubTotal()),
        totalPrice: parseFloat(calculateTotalPrice()),
      });
      const updatedInvoice = await connection.patch(
        `booking/invoice/update/${invoice_id}`,
        requestBody,
      );
      setIsLoading(false);
      Alert.alert(
        t('Invoice Updated'),
        t('invoice has been updated successfully'),
      );
      navigation.goBack();
      //console.log(updatedInvoice);
    } catch (e) {
      setIsLoading(false);
      console.error(e);
      Alert.alert(t('Try Again'), t('Failed to update invoice'));
    }
  };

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

  // Function to calculate sub total price
  const calculateSubTotal = () => {
    return items
      .reduce(
        (total, item) =>
          total + parseInt(item.quantity, 10) * parseFloat(item.price),
        0,
      )
      .toFixed(2);
  };

  // Function to calculate service fee
  const calculateServiceFee = () => {
    return (parseFloat(calculateSubTotal()) * 0.1).toFixed(2);
  };

  // Function to calculate promo discount
  const calculatePromoDiscount = () => {
    return (Invoice?.promoDiscount ?? 0).toFixed(2);
  };

  // Function to calculate total price
  const calculateTotalPrice = () => {
    return (
      parseFloat(calculateSubTotal()) +
      parseFloat(calculateServiceFee()) -
      parseFloat(calculatePromoDiscount())
    ).toFixed(2);
  };

  //Function to send invoice
  const sendInvoice = async () => {
    setIsLoading(true);

    const requestBody = JSON.stringify({
      bookingID: route.params.booking_id,
      customerID: route.params.customer_id,
      taskerID: user._id,
      subTotalPrice: parseFloat(calculateSubTotal()),
      serviceFee: parseFloat(calculateServiceFee()),
      totalPrice: parseFloat(calculateTotalPrice()),
      items: items,
    });

    try {
      const createdInvoice = await connection.post(
        'booking/invoice/create',
        requestBody,
      );

      await connection.patch(`bookings/update/${route.params.booking_id}`, {
        invoiceID: createdInvoice.data._id,
      });
      setIsLoading(false);
      setInvoice(createdInvoice.data.invoiceID);
      setInvoice_id(createdInvoice.data._id);
      Alert.alert(
        t('Invoice Sent'),
        t('invoice has been sent to the customer successfully'),
      );
      navigation.goBack();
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
      <View className="flex-1 p-5 bg-primaryWhite">
        <ScrollView className="flex" showsVerticalScrollIndicator={false}>
          <View className="flex-1 ">
            <View className="flex-row justify-between mb-5 ">
              <View className="flex-1 ">
                <Text className="font-bold text-black">
                  {t('Invoice Date')}
                </Text>
                <Text>{currentDate}</Text>
              </View>
              <View className="items-end flex-1 mr-3">
                <Text className="font-bold text-right text-black">
                  {t('Invoice No')}
                </Text>
                <Text className="text-right">{Invoice?.invoiceID}</Text>
              </View>
            </View>

            <View className="mb-5 border-2 border-gray-300 rounded">
              <View className="flex-row items-center justify-between p-2 ">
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
                  className="flex-row items-center justify-between p-2">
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
            </View>

            {/* Summary Details */}
            <View className="flex-row justify-between mt-5 mb-4 mr-2">
              <View className="items-start flex-1 basis-2/3">
                {/* Sub total */}
                <View className="flex-row justify-between w-full mt-2">
                  <Text className="text-base font-medium text-secondaryBlack">
                    Subtotal
                  </Text>
                  <Text className="text-base font-medium ">
                    {t('Rs')} {calculateSubTotal()}
                  </Text>
                </View>

                {/* service fee */}
                <View className="flex-row justify-between w-full mt-2">
                  <Text className="text-base font-medium text-secondaryBlack">
                    Service fee
                  </Text>
                  <Text className="text-base font-medium ">
                    {calculateServiceFee()}
                  </Text>
                </View>

                {/* promo discount */}
                <View className="flex-row justify-between w-full mt-2">
                  <Text className="text-base font-medium text-secondaryBlack">
                    Promo
                  </Text>
                  <Text className="text-base font-medium ">
                    {calculatePromoDiscount()}
                  </Text>
                </View>

                {/* Total */}
                <View className="flex-row justify-between w-full mt-2 mb-14">
                  <Text className="text-base font-medium text-secondaryBlack ">
                    Total
                  </Text>
                  <Text className="text-base font-medium text-secondaryBlack">
                    Rs. {calculateTotalPrice()}
                  </Text>
                </View>
              </View>
              <View className="ml-2">
                <Button title={t('Add Item')} onPress={addItem} size="sm" />
              </View>
            </View>
          </View>
        </ScrollView>
        <View className="flex-row mb-2 ">
          {Invoice?._id ? (
            <View className="flex-1">
              <Button
                title={t('Update Invoice')}
                secondary
                onPress={updateInvoice}
                disabled={route.params.bookingStatus === 'completed'}
              />
            </View>
          ) : (
            <View className="flex-1">
              <Button
                title={t('Send Invoice')}
                secondary
                onPress={sendInvoice}
                disabled={calculateTotalPrice() === 'NaN' || items.length === 0}
              />
            </View>
          )}
        </View>
      </View>
    );
  }
};

export default BookingInvoiceScreen;
