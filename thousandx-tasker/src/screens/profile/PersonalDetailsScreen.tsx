import {View, Dimensions, ScrollView, Pressable} from 'react-native';
import React, {useState} from 'react';
import {Screen, useNav} from '../../navigation/RootNavigation';
import {Text} from '../../components/rneui';
import Icon from 'react-native-vector-icons/FontAwesome6';
import {Colors} from '../../utils/Colors';
import {SafeAreaView} from 'react-native-safe-area-context';

export const PersonalDetailsScreen: Screen<'PersonalDetails'> = ({route}) => {
  const screenWidth = Dimensions.get('window').width;

  const RPW = (percentage: number) => {
    return (percentage / 100) * screenWidth;
  };
  const navigation = useNav(); // Navigation instance

  const [state, setState] = useState<string>('');
  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScrollView
        keyboardShouldPersistTaps={'handled'}
        showsVerticalScrollIndicator={false}
        style={{marginHorizontal: RPW(10)}}
        className="flex-1 bg-white">
        <View className="flex-1 bg-white mt-10">
          <View className="flex flex-col mb-7">
            <Text className="text-base font-bold text-SecondaryGrey">Name</Text>
            <Text className="text-SecondaryGrey">K Amath Wijesuriya</Text>
          </View>
          <View className="flex flex-col mb-7">
            <Text className="text-base font-bold text-SecondaryGrey">
              Email
            </Text>
            <Text className="text-SecondaryGrey">amath@123.gmail.com</Text>
          </View>
          <View className="flex flex-col mb-7">
            <Text className="text-base font-bold text-SecondaryGrey">
              Home town
            </Text>
            <Text className="text-SecondaryGrey">Kottawa</Text>
          </View>
        </View>
        <View className="flex flex-row justify-end">
          <Pressable
            onPress={() => {
              navigation.navigate('EditProfile');
            }}
            style={{marginVertical: RPW(60), marginHorizontal: RPW(0)}}>
            <View className="rounded-full bg-secondaryBlue p-3">
              <Icon name="edit" size={30} color={Colors.PrimaryWhite} />
            </View>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
