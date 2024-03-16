import {View, Text, StyleSheet} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import React, {useState} from 'react';
import {Screen} from '../../navigation/RootNavigation';
import {invoiceData} from '../../data/InvoiceData';
import {ScrollView} from '../../components/rneui';
import {Colors} from '../../utils/Colors';

const OrderInvoiceScreen: Screen<'OrderInvoice'> = ({route}) => {
  const [invoice, setInvoice] = useState(invoiceData);
  return (
    <SafeAreaView className="flex-1 bg-primaryWhite">
      <ScrollView>
        <View className="flex-1 px-6 pt-10 ">
          {/* title */}
          <View className="w-full">
            <Text className="text-2xl font-bold text-center text-colors-PrimaryBlack">
              Invoice
            </Text>
          </View>

          {/* invoice info */}
          <View className="flex-row justify-between mt-8">
            <View className="flex-row">
              <Text style={styles.label}>Invoice Number:</Text>
              <Text style={styles.text}>{invoiceData.invoiceNumber}</Text>
            </View>
            <View className="flex-row">
              <Text style={styles.label}>Invoice Date:</Text>
              <Text style={styles.text}>{invoiceData.invoiceDate}</Text>
            </View>
          </View>

          {/* Customer Info */}
          <View className="mt-2 border-t-[1px] border-colors-PrimaryBlack" />
          <View className="mt-5">
            <Text style={styles.subtitle}>Customer Information</Text>
            <View className="flex-row my-2">
              <Text style={styles.label}>Name:</Text>
              <Text style={styles.text}>{invoiceData.customerName}</Text>
            </View>
            <View className="flex-row my-2">
              <Text style={styles.label}>No:</Text>
              <Text style={styles.text}>{invoiceData.customerNumber}</Text>
            </View>
            <View className="flex-row my-2">
              <Text style={styles.label}>Address:</Text>
              <Text style={styles.text}>{invoiceData.customerAddress}</Text>
            </View>
          </View>

          {/* Item info */}
          <View className="border-t-[1px] border-colors-PrimaryBlack mt-2" />
          <View className="mt-5">
            <Text style={styles.subtitle}>Invoice Items</Text>
            {invoiceData.items.map(item => (
              <View style={styles.item} key={item.id}>
                <Text style={styles.itemName}>{item.name}</Text>
                <Text style={styles.itemDetails}>
                  {item.quantity} x ${item.price}
                </Text>
                <Text style={styles.itemTotal}>${item.total}</Text>
              </View>
            ))}
          </View>

          {/* Total Amount */}
          <View className="border-t-[1px] border-colors-PrimaryBlack mt-2" />
          <View style={styles.totalContainer}>
            <Text style={styles.label}>Total:</Text>
            <Text style={styles.total}>${invoiceData.total}</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  label: {
    color: Colors.PrimaryBlack,
    fontWeight: 'bold',
  },
  text: {
    color: 'grey',
    marginLeft: 5,
    fontWeight: '600',
  },

  subtitle: {
    color: Colors.PrimaryBlack,
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  item: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 5,
  },
  itemName: {
    fontSize: 16,
  },
  itemDetails: {},
  itemTotal: {
    fontWeight: 'bold',
  },
  totalContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 20,
  },
  total: {
    color: Colors.PrimaryBlack,
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default OrderInvoiceScreen;
