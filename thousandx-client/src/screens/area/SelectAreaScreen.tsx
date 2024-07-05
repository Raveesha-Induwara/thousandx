import {
  View,
  Image,
  ScrollView,
  Dimensions,
  StatusBar,
  SafeAreaView,
  StyleSheet,
  BackHandler,
  Alert,
} from 'react-native';
import React, {useCallback, useState} from 'react';
import {Colors} from '../../utils/Colors';
import {Screen, useNav} from '../../navigation/RootNavigation';
import {useTranslation} from 'react-i18next';
import {Text, Button} from '../../components/rneui';
import {useFocusEffect} from '@react-navigation/native';
import {useConnection, useUser} from '@sezenta/react-native-connection';
import Form from '../../components/form';

// Get screen dimension
const screenWidth = Dimensions.get('window').width;
const screenHeight = Dimensions.get('window').height;

// RPW and RPH are functions to set responsive width and height
const RPW = (percentage: number) => {
  return (percentage / 100) * screenWidth;
};
const RPH = (percentage: number) => {
  return (percentage / 100) * screenHeight;
};

export const SelectAreaScreen: Screen<'SelectArea'> = ({route}) => {
  const {firstName, lastName} = route.params;
  const navigation = useNav();
  const {t} = useTranslation();
  const user = useUser();
  const [form] = Form.useForm();
  const connection = useConnection();
  const [loading, setLoading] = useState<boolean>(false);

  // Update the client district and city
  const submit = useCallback(
    async (values: any) => {
      setLoading(true);
      try {
        if (user) {
          const res = connection.patch(`client/${user.phone}`, {
            firstName: firstName,
            lastName: lastName,
            district: values.district,
            homeTown: values.city,
          });
          res.then(response => {
            console.log(response.data);
            navigation.navigate('Tab');
          });
        }
      } catch (e) {
        console.log('Error ', e);
      } finally {
        setLoading(false);
      }
    },
    [connection, firstName, lastName, navigation, user],
  );

  // Back handler function
  // Stop Going back from Select Area to Login
  const handlerBackPress = () => {
    Alert.alert('Exit from App', 'Are you sure want to exit?', [
      {
        text: 'Cancel',
        onPress: () => null,
        style: 'cancel',
      },
      {
        text: 'Exit',
        onPress: () => BackHandler.exitApp(),
      },
    ]);
    return true;
  };

  useFocusEffect(() => {
    BackHandler.addEventListener('hardwareBackPress', handlerBackPress);
    return () => {
      BackHandler.removeEventListener('hardwareBackPress', handlerBackPress);
    };
  });

  return (
    <SafeAreaView className="flex-1">
      <StatusBar backgroundColor={Colors.PrimaryWhite} />
      <ScrollView
        showsVerticalScrollIndicator={false}
        style={{backgroundColor: Colors.PrimaryWhite}}>
        <View style={{marginHorizontal: RPW(8), marginVertical: RPH(10)}}>
          <View className="my-8 items-center">
            <Text className="text-2xl font-semibold text-primaryBlack">
              {t('Select your area')}
            </Text>
          </View>

          <View className="-mt-20 -mb-20 items-center">
            <Image
              source={require('../../assets/app-images/location_track.png')}
              style={styles.Image}
            />
          </View>

          {/* Call drop down component */}
          <View className="flex-grow my-3">
            <Form form={form} onFinish={submit}>
              <Form.Items
                schema={[
                  {
                    id: 'district',
                    name: 'District',
                    type: 'enum',
                    props: {type: 'District'},
                    options: {
                      rules: [
                        {required: true, message: 'District is required'},
                      ],
                    },
                  },
                  {
                    id: 'city',
                    name: 'City',
                    type: 'enum',
                    props: (value: any) => {
                      return {
                        type: 'City',
                        filter: (v: any) => {
                          return v.district === value.district;
                        },
                      };
                    },
                    options: {
                      rules: [{required: true, message: 'City is required'}],
                    },
                  },
                ]}
              />
            </Form>
          </View>

          <View className="mt-5">
            <Button
              title={t('Continue')}
              loading={loading}
              secondary
              onPress={() => form.submit()}
            />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  Image: {
    marginTop: -30,
    width: RPW(80),
    resizeMode: 'contain',
  },
});
