import React, {useEffect, useState} from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
  ActivityIndicator,
} from 'react-native';
import {Button, Text} from '../../components/rneui';
import Icon from 'react-native-vector-icons/FontAwesome'; // Import the icon library
import {useTranslation} from 'react-i18next';
import {Screen, useNav} from '../../navigation/RootNavigation';
import {useConnection, useUser} from '@sezenta/react-native-connection';
import {Colors} from '../../utils/Colors';
import AntDesign from 'react-native-vector-icons/AntDesign';

interface Quotation {
  _id: string;
  status: string;
  quotationID: string;
  booking_id: string;
  subTotalPrice: number;
  serviceFee: number;
  promoDiscount: number;
  items: [{itemName: string; quantity: number; unitPrice: number}];
  totalPrice: number;
}

interface Item {
  itemName: string;
  quantity: number;
  unitPrice: number;
}

const QuotationFormScreen: Screen<'QuotationFormScreen'> = ({route}) => {
  const {t} = useTranslation();
  const user = useUser();
  const navigation = useNav();
  // Get current date
  const [Quotation, setQuotation] = useState<Quotation>();
  const [quotation_id, setQuotation_id] = useState(route.params.quotation_id);
  const [items, setItems] = useState<
    {itemName: string; quantity: number; unitPrice: number}[]
  >([]);
  const connection = useConnection();
  const [isLoading, setIsLoading] = useState(true);
  const [loading, setLoading] = useState(false);

  //Fetch Quotation Data
  useEffect(() => {
    if (quotation_id) {
      const fetchQuotation = async () => {
        try {
          const quotation = await connection.get(
            `booking/quotation/${quotation_id}`,
          );
          setItems(quotation.data.items);
          setQuotation(quotation.data);
          setQuotation_id(quotation.data._id);
          setIsLoading(false);
        } catch (e) {
          console.error(e);
          Alert.alert(t('Try Again'), t('Failed to get quotation data'));
        }
      };
      fetchQuotation();
    } else {
      setIsLoading(false);
    }
  }, [connection, quotation_id, t]);

  //update quotation

  const updateQuotation = async () => {
    setLoading(true);
    try {
      const requestBody = JSON.stringify({
        items: items,
        ServiceFee: calculateServiceFee(),
        SubTotalPrice: calculateSubTotal(),
        promoDiscount: calculatePromoDiscount(),
        TotalPrice: calculateTotalPrice(),
        status: 'Pending',
      });
      console.log('requestBody', requestBody);

      const updatedQuotation = await connection.patch(
        `booking/quotation/update/${quotation_id}`,
        requestBody,
      );
      setLoading(false);
      Alert.alert(
        t('Quotation Updated'),
        t('quotation has been updated successfully'),
      );
      setQuotation(updatedQuotation.data);
    } catch (e) {
      setLoading(false);
      Alert.alert(t('Try Again'), t('Failed to update quotation'));
      return;
    } finally {
      const msg =
        user.firstName +
        ' ' +
        user.lastName +
        ' ' +
        'has updated the quotation';
      sendNotification(msg);
    }
  };

  // Function to add an item
  const addItem = () => {
    setItems([...items, {itemName: '', quantity: 0, unitPrice: 0}]);
  };

  // Function to remove an item
  const removeItem = (index: number) => {
    const updatedItems = [...items];
    updatedItems.splice(index, 1);
    setItems(updatedItems);
  };

  // Function to update item details
  const updateItem = (
    index: number,
    field: keyof Item,
    value: string | number,
  ) => {
    const updatedItems = [...items];
    if (field === 'quantity') {
      updatedItems[index][field] = Number(value);
    }
    if (field === 'unitPrice') {
      updatedItems[index][field] = Number(value);
    }
    if (field === 'itemName') {
      updatedItems[index][field] = String(value);
    }
    setItems(updatedItems);
  };

  // Function to calculate sub total price
  const calculateSubTotal = () => {
    return items.reduce(
      (total, item) => total + item.quantity * item.unitPrice,
      0,
    );
  };

  // Function to calculate service fee
  const calculateServiceFee = () => {
    return Quotation?.serviceFee ?? 0;
  };

  // Function to calculate promo discount
  const calculatePromoDiscount = () => {
    return Quotation?.promoDiscount ?? 0;
  };

  // Function to calculate total price
  const calculateTotalPrice = () => {
    return (
      calculateSubTotal() + calculateServiceFee() - calculatePromoDiscount()
    );
  };

  //Function to send qutation
  const createQuotation = async () => {
    setIsLoading(true);

    const requestBody = JSON.stringify({
      booking_id: route.params.booking_id,
      items: items,
      SubTotalPrice: calculateSubTotal(),
      ServiceFee: calculateServiceFee(),
      promoDiscount: calculatePromoDiscount(),
      TotalPrice: calculateTotalPrice(),
    });

    console.log('requestBody', requestBody);

    try {
      const createdQuotation = await connection.post(
        'booking/quotation/create',
        requestBody,
      );
      await connection.patch(`bookings/update/${route.params.booking_id}`, {
        quotation_id: createdQuotation.data._id,
      });
      setIsLoading(false);
      setQuotation(createdQuotation.data.quotationID);
      setQuotation_id(createdQuotation.data._id);
      Alert.alert(
        t('Quotation Sent'),
        t('quotation has been sent to the customer successfully'),
      );
      navigation.goBack();
    } catch (e) {
      setIsLoading(false);
      console.error(e);
      Alert.alert(t('Try Again'), t('Failed to send quotation'));
      return;
    } finally {
      const msg =
        user.firstName + ' ' + user.lastName + ' ' + 'has sent a quotation';
      sendNotification(msg);
    }
  };

  //send notification function
  const sendNotification = async (message: string) => {
    try {
      const res3 = await connection.get(
        `notification/fcm-token/${route.params.client_id}`,
      );
      const token = res3.data[0].tokens;
      await connection.post('notification/send/', {
        token,
        message,
      });
      await connection.post(
        'notification/notification-client/',
        JSON.stringify({
          clientID: route.params.client_id,
          notification: message,
        }),
      );
    } catch (e) {
      console.log('Error ', e);
    }
  };

  //loading view when data set loading
  if (isLoading) {
    return (
      <View className="justify-center flex-1 bg-primaryWhite">
        <ActivityIndicator size={'large'} color={Colors.PrimaryBlue} />
        <Text className="mt-5 text-center text-secondaryBlue">
          {t('Loading...')}
        </Text>
      </View>
    );
  } else {
    return (
      <View className="flex-1 p-6 bg-primaryWhite">
        <ScrollView className="flex" showsVerticalScrollIndicator={false}>
          <View className="flex-1 ">
            <View className="mb-5">
              {route.params.quotation_id ? (
                <Text className="text-[13px] font-semibold text-center text-SecondaryGreen">
                  {t('Quotation id:')} {Quotation?.quotationID}
                </Text>
              ) : (
                <View className="items-center justify-center">
                  <View className="p-1 rounded-sm bg-SecondaryGreen">
                    <Text className="text-sm text-white">{t('New')}</Text>
                  </View>
                </View>
              )}
              <View className="items-center justify-center">
                {Quotation?.status === 'Accepted' && Quotation._id ? (
                  <View className="p-2 my-2 rounded-md bg-secondaryBlue">
                    <Text className="text-sm text-white">
                      {Quotation?.status}
                    </Text>
                  </View>
                ) : null}
                {Quotation?.status === 'Rejected' && Quotation._id ? (
                  <View className="p-2 my-2 bg-red-500 rounded-md">
                    <Text className="text-sm font-semibold text-white">
                      {Quotation?.status}
                    </Text>
                  </View>
                ) : null}
                {Quotation?.status === 'Pending' && Quotation._id ? (
                  <View className="p-2 my-2 rounded-md bg-SecondaryGreen">
                    <Text className="text-sm font-semibold text-white">
                      {Quotation?.status}
                    </Text>
                  </View>
                ) : null}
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
                    value={item.itemName}
                    onChangeText={text => updateItem(index, 'itemName', text)}
                  />
                  <TextInput
                    className="flex-1 p-2 ml-2 text-black border-2 border-gray-200 rounded"
                    value={item.quantity.toString()}
                    onChangeText={text => updateItem(index, 'quantity', text)}
                    keyboardType="numeric"
                  />
                  <TextInput
                    className="flex-1 p-2 ml-2 text-black border-2 border-gray-200 rounded"
                    value={item.unitPrice.toString()}
                    onChangeText={text => updateItem(index, 'unitPrice', text)}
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
            <View className="items-center justify-start">
              <TouchableOpacity onPress={addItem}>
                <View className="flex-row items-center justify-center px-2 rounded-md ">
                  <Text className="mr-1 font-medium text-secondaryBlue">
                    {t('Add Item')}
                  </Text>
                  <AntDesign
                    name="pluscircleo"
                    size={24}
                    color={Colors.PrimaryYellow}
                    style={{alignSelf: 'center', padding: 5}}
                  />
                  {/* <Button title={t('Add Item')} onPress={addItem} size="sm" /> */}
                </View>
              </TouchableOpacity>
            </View>

            {/* Summary Details */}
            <View className="flex-row justify-between mt-5 mb-4 mr-2">
              <View className="items-start flex-1 basis-2/3">
                {/* Sub total */}
                <View className="flex-row justify-between w-full mt-2">
                  <Text className="text-base font-medium text-secondaryBlack">
                    {t('Subtotal')}
                  </Text>
                  <Text className="text-base font-medium ">
                    {t('Rs')} {calculateSubTotal()}
                  </Text>
                </View>

                {/* service fee */}
                <View className="flex-row justify-between w-full mt-2">
                  <Text className="text-base font-medium text-secondaryBlack">
                    {t('Service fee')}
                  </Text>
                  <Text className="text-base font-medium ">
                    {calculateServiceFee()}
                  </Text>
                </View>

                {/* promo discount */}
                <View className="flex-row justify-between w-full mt-2">
                  <Text className="text-base font-medium text-secondaryBlack">
                    {t('Promo')}
                  </Text>
                  <Text className="text-base font-medium ">
                    {calculatePromoDiscount()}
                  </Text>
                </View>

                {/* Total */}
                <View className="flex-row justify-between w-full mt-2 mb-14">
                  <Text className="text-base font-medium text-secondaryBlack ">
                    {t('Total')}
                  </Text>
                  <Text className="text-base font-medium text-secondaryBlack">
                    {t('Rs.')} {calculateTotalPrice()}
                  </Text>
                </View>
              </View>
            </View>
          </View>
        </ScrollView>
        <View className="flex-row mb-2 ">
          {Quotation?._id ? (
            <View className="flex-1">
              <Button
                title={t('Update Quotation')}
                secondary
                onPress={updateQuotation}
                loading={loading}
                disabled={route.params.bookingStatus === 'completed'}
              />
            </View>
          ) : (
            <View className="flex-1">
              <Button
                title={t('Send Quotation')}
                secondary
                onPress={createQuotation}
                disabled={calculateTotalPrice() === 0 || items.length === 0}
              />
            </View>
          )}
        </View>
      </View>
    );
  }
};

export default QuotationFormScreen;
