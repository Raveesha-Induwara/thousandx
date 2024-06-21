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
  quotationID: string;
  booking_id: string;
  status: string;
  SubTotalPrice: number;
  ServiceFee: number;
  promoDiscount: number;
  items: [{itemName: string; quantity: number; unitPrice: number}];
  TotalPrice: number;
}

interface Item {
  itemName: string;
  quantity: number;
  unitPrice: number;
}

export const QuotationScreen: Screen<'Quotation'> = ({route}) => {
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
  const [acceptLoading, setAcceptLoading] = useState(false);
  const [rejectLoading, setRejectLoading] = useState(false);

  //Fetch Quotation Data
  useEffect(() => {
    if (quotation_id) {
      const fetchQuotation = async () => {
        try {
          const invoice = await connection.get(
            `booking/quotation/${quotation_id}`,
          );
          setItems(invoice.data.items);
          setQuotation(invoice.data);
          setQuotation_id(invoice.data._id);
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
  }, [quotation_id]);

  // Accept Quotation Data
  const acceptQuotation = async () => {
    setAcceptLoading(true);
    try {
      const response = await connection.patch(
        `booking/quotation/update/${quotation_id}`,
        {
          status: 'Accepted',
        },
      );
      setQuotation(response.data);
      setAcceptLoading(false);
    } catch (e) {
      Alert.alert(t('Try Again'), t('Failed to accept quotation'));
      setAcceptLoading(false);
    }
  };

  // Reject Quotation
  const rejectQuotation = async () => {
    setRejectLoading(true);
    try {
      const response = await connection.patch(
        `booking/quotation/update/${quotation_id}`,
        {
          status: 'Rejected',
        },
      );
      setQuotation(response.data);
      setRejectLoading(false);
    } catch (e) {
      Alert.alert(t('Try Again'), t('Failed to reject quotation'));
      setRejectLoading(false);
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
              <View className="items-center justify-center">
                <Text className="text-sm font-medium text-SecondaryGreen">
                  quotation id : {Quotation?.quotationID}
                </Text>
                {Quotation?.status === 'Accepted' ? (
                  <View className="p-2 my-2 rounded-md bg-secondaryBlue">
                    <Text className="text-sm text-white">
                      {Quotation?.status}
                    </Text>
                  </View>
                ) : null}
                {Quotation?.status === 'Rejected' ? (
                  <View className="p-2 my-2 bg-red-500 rounded-md">
                    <Text className="text-sm font-semibold text-white">
                      {Quotation?.status}
                    </Text>
                  </View>
                ) : null}
                {Quotation?.status === 'Pending' ? (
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
                    editable={false}
                  />
                  <TextInput
                    className="flex-1 p-2 ml-2 text-black border-2 border-gray-200 rounded"
                    value={item.quantity.toString()}
                    editable={false}
                  />
                  <TextInput
                    className="flex-1 p-2 ml-2 text-black border-2 border-gray-200 rounded"
                    value={item.unitPrice.toString()}
                    editable={false}
                  />
                  {/* <TouchableOpacity
                    onPress={() => removeItem(index)}
                    className="p-2 ml-2 rounded-sm bg-primaryWhite">
                    <Text>
                      <Icon name="times" size={20} color="black" />
                    </Text>
                  </TouchableOpacity> */}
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
                    {t('Rs')} {Quotation?.SubTotalPrice ?? 0}
                  </Text>
                </View>

                {/* service fee */}
                <View className="flex-row justify-between w-full mt-2">
                  <Text className="text-base font-medium text-secondaryBlack">
                    Service fee
                  </Text>
                  <Text className="text-base font-medium ">
                    {Quotation?.ServiceFee ?? 0}
                  </Text>
                </View>

                {/* promo discount */}
                <View className="flex-row justify-between w-full mt-2">
                  <Text className="text-base font-medium text-secondaryBlack">
                    Promo
                  </Text>
                  <Text className="text-base font-medium ">
                    {Quotation?.promoDiscount ?? 0}
                  </Text>
                </View>

                {/* Total */}
                <View className="flex-row justify-between w-full mt-2 mb-14">
                  <Text className="text-base font-medium text-secondaryBlack ">
                    Total
                  </Text>
                  <Text className="text-base font-medium text-SecondaryGreen">
                    Rs. {Quotation?.TotalPrice ?? 0}
                  </Text>
                </View>
              </View>
            </View>
          </View>
        </ScrollView>
        {/* Accept and Reject Button */}

        <View className="flex-row mb-2 ">
          <View className="flex-1 mx-1">
            <Button
              title={t('Accept')}
              onPress={acceptQuotation}
              secondary
              loading={acceptLoading}
            />
          </View>
          <View className="flex-1 mx-1">
            <Button
              title={t('Reject')}
              onPress={rejectQuotation}
              error
              loading={rejectLoading}
            />
          </View>
        </View>
      </View>
    );
  }
};
