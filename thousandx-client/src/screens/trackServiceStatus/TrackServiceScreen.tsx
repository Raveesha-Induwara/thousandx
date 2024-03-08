import {useState} from 'react';
import {Screen, useNav} from '../../navigation/RootNavigation';
import {
  SafeAreaView,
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
    {time: '10:45', title: 'Event 2', description: 'Event 2 Description'},
    {time: '12:00', title: 'Event 3', description: 'Event 3 Description'},
    {time: '14:00', title: 'Event 4', description: 'Event 4 Description'},
    {time: '16:30', title: 'Event 5', description: 'Event 5 Description'},
    {time: '16:30', title: 'Event 5', description: 'Event 5 Description'},
  ];

  return (
    <SafeAreaView className="flex-1">
      {/* Whole Container */}
      <View className="flex-1 mt-5 bg-colors-PrimaryLightGrey">
        <StatusBar
          backgroundColor={Colors.PrimaryBlue}
          barStyle={'light-content'}
        />
        <View className="justify-center h-20 ">
          {/*Back arrow -navigation*/}
          <TouchableOpacity onPress={navigation.goBack}>
            <AntDesign
              name="left"
              size={30}
              style={{
                position: 'absolute',
                color: Colors.PrimaryBlack,
                //alignSelf: 'center',
                fontWeight: 'bold',
                marginLeft: 15,
              }}
            />
          </TouchableOpacity>

          <Text className="text-2xl font-bold text-center text-colors-PrimaryBlack">
            Service Summary
          </Text>
        </View>

        {/* Timeline Indicator */}
        <View className="flex-1 pl-5 m-5 ">
          <Timeline
            data={data}
            circleSize={20}
            separator={true}
            circleColor={Colors.PrimaryYellow}
            //lineColor=''
            //timeStyle={}
            //descriptionStyle={}
            innerCircle="dot"
          />
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({});

export default TrackServiceScreen;
