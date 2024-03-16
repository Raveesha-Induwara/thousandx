import {useState} from 'react';
import {Screen, useNav} from '../../navigation/RootNavigation';
import {
  StatusBar,
  StyleSheet,
  Text,
  View,
  Dimensions,
  TouchableOpacity,
} from 'react-native';
import StepIndicator from 'react-native-step-indicator';
//import {statusData} from '../../data/oderStatus';
import {Colors} from '../../utils/Colors';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Timeline from 'react-native-timeline-flatlist';
import {Header} from '../../components/HeaderNav';
import {ScrollView} from '../../components/rneui';
import {color} from '@rneui/base';
import {SafeAreaView} from 'react-native-safe-area-context';

const {width, height} = Dimensions.get('window');

const TrackServiceScreen: Screen<'TrackService'> = ({route}) => {
  const navigation = useNav();
  //const [bookingStatus, setBookingStatus] = useState(statusData); // to store retrieve data

  const data = [
    {
      time: '09:00',
      title: 'Service Booked',
      description: 'Service has been successfuly booked',
    },
    {
      time: '10:45',
      title: 'Booking is accepted',
      description: 'Event 2 Description',
    },
    {
      time: '12:00',
      title: 'Payment method selected',
      description: 'Event 3 Description',
    },
    {
      time: '14:00',
      title: 'Process is ongoing',
      description: 'Event 4 Description',
    },
    {
      time: '16:30',
      title: 'Process completed',
      description: 'Event 5 Description',
    },
    {time: '16:30', title: 'Reviewed', description: 'Event 5 Description'},
  ];

  return (
    <SafeAreaView className="flex-1">
      <StatusBar
        backgroundColor={Colors.PrimaryWhite}
        barStyle={'dark-content'}
      />
      {/* Whole Container */}
      <View className="flex-1 ">
        {/* Header component */}
        <Header title="Service status"></Header>

        {/* Timeline Indicator */}
        <View className="h-screen px-5 pt-5 -mt-10 bg-primaryLightGrey">
          <Timeline
            data={data}
            circleSize={20}
            separator={true}
            circleColor={Colors.PrimaryYellow}
            //lineColor=''
            //timeStyle={}
            //descriptionStyle={}
            innerCircle="dot"
            titleStyle={{
              color: Colors.PrimaryBlack,
            }}
          />
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({});

export default TrackServiceScreen;
