// import {useState} from 'react';
// import {Screen, useNav} from '../../navigation/RootNavigation';
import {StatusBar, View, FlatList} from 'react-native';
import {Colors} from '../../utils/Colors';
import {SafeAreaView} from 'react-native-safe-area-context';
import FontAwesome6Icon from 'react-native-vector-icons/FontAwesome6';
import {Text} from '../../components/rneui';
import {Screen} from '../../navigation/RootNavigation';

// const {width, height} = Dimensions.get('window');

interface StatusItem {
  date: String;
  time: String;
  description: String;
}

const TrackServiceScreen: Screen<'TrackService'> = ({}) => {
  const data = [
    {
      time: '09:00',
      date: '2024.01.5',
      title: 'Service Booked',
      description: 'Service has been successfuly booked',
    },
    {
      time: '10:45',
      date: '2024.01.13',
      title: 'Booking is accepted',
      description: 'Event 2 Description',
    },
    {
      time: '12:00',
      date: '2024.01.18',
      title: 'Payment method selected',
      description: 'Event 3 Description',
    },
    {
      time: '14:00',
      date: '2024.01.20',
      title: 'Process is ongoing',
      description: 'Event 4 Description',
    },
    {
      time: '16:30',
      date: '2024.01.21',
      title: 'Process completed',
      description: 'Event 5 Description',
    },
  ];

  return (
    <SafeAreaView className="flex-1 bg-primaryWhite">
      <StatusBar
        backgroundColor={Colors.PrimaryWhite}
        barStyle={'dark-content'}
      />

      {/* Whole Container */}
      <View className="flex-1 px-10">
        <FlatList data={data} renderItem={({item}) => <Status item={item} />} />
      </View>
    </SafeAreaView>
  );
};

const Status: React.FC<{item: StatusItem}> = ({item}) => {
  return (
    <View className="flex-row my-4 ">
      <View className="justify-center">
        <FontAwesome6Icon
          name="check-circle"
          size={22}
          style={{
            color: Colors.SecondaryBlue,
          }}
        />
      </View>
      <View className="flex-col ml-3">
        <Text className="font-sans text-base">{item.description}</Text>
        <View className="flex-row mt-1">
          <Text className="text-sm">{item.date}</Text>
          <Text className="ml-2 text-sm">{item.time}</Text>
        </View>
      </View>
    </View>
  );
};

export default TrackServiceScreen;
