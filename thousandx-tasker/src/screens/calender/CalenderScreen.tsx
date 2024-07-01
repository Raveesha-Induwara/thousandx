import {
  BackHandler,
  View,
  Dimensions,
  ScrollView,
  StatusBar,
  ActivityIndicator,
} from 'react-native';
import {Text} from '../../components/rneui';
import React, {useCallback, useEffect} from 'react';
import {useFocusEffect} from '@react-navigation/native';
import {useTranslation} from 'react-i18next';
import {Calendar} from 'react-native-calendars';
import {useState} from 'react';
import {Colors} from '../../utils/Colors';
import {useConnection, useUser} from '@sezenta/react-native-connection';
import {TaskLabel} from '../../components/task-label/TaskLabel';
import messaging from '@react-native-firebase/messaging';
// Get screen dimension
const screenWidth = Dimensions.get('window').width;

// RPH is a function to set responsive width
const RPW = (percentage: number) => {
  return (percentage / 100) * screenWidth;
};

export const CalenderScreen = () => {
  var today = new Date();
  const todayDate = today.toISOString().split('T')[0];
  const {t} = useTranslation();
  const user = useUser();
  const connection = useConnection();
  const [isLoading, setLoading] = useState<boolean>(false);
  const [selectedDate, setSelectedDate] = useState(todayDate); //to handle the date selected from the calander
  const [jobList, setJobList] = useState<Array<any>>([]);
  const [allTasks, setAllTasks] = useState<Array<any>>([]);

  // Get all accepted booking under selected date
  useFocusEffect(
    useCallback(() => {
      const fetchData = async () => {
        setLoading(true);
        try {
          if (user) {
            const res = await connection.get(
              `bookings/accepted/tasker/${user._id}/${selectedDate}`,
            );
            setJobList(res.data);
            const res2 = await connection.get(
              `bookings/ongoing/tasker/accepted/${user._id}`,
            );
            setAllTasks(res2.data);

            const res3 = await connection.get(
              `notification/fcm-token/${user._id}`,
            );
            console.log('User fcm token', res3.data.tokens[0].fcmToken);
          }
        } catch (error) {
          console.log('Error', error);
        } finally {
          setLoading(false);
        }
      };
      fetchData();
    }, [connection, selectedDate, user]),
  );

  //Requests the user's permission to receive notifications
  async function requestUserPermission(): Promise<void> {
    console.log('Token1');
    const authStatus = await messaging().requestPermission();
    const enabled =
      authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
      authStatus === messaging.AuthorizationStatus.PROVISIONAL;

    if (enabled) {
      console.log('Authorization status:', authStatus);
    }
  }

  //Retrieves the FCM token for the device
  const getToken = async () => {
    console.log('Token2');
    const token = await messaging().getToken();
    console.log('Token', token);
    console.log('User ID', user._id);
    const res2 = await connection.post(
      'notification/fcm-token/',
      JSON.stringify({userID: user._id, fcmToken: token}),
    );

    console.log('fcm token data', res2.data);
  };

  useEffect(() => {
    requestUserPermission();
    getToken();
  }, [user]);

  // Back handler function
  // Stop Going back from Home to Login
  const handlerBackPress = () => {
    BackHandler.exitApp();
    return true;
  };

  useFocusEffect(() => {
    BackHandler.addEventListener('hardwareBackPress', handlerBackPress);
    return () => {
      BackHandler.removeEventListener('hardwareBackPress', handlerBackPress);
    };
  });

  // const dates = [
  //   {scheduledDate: '2024-05-01'},
  //   {scheduledDate: '2024-05-02'},
  //   {scheduledDate: '2024-05-04'},
  // ];

  let dates: any = {};

  allTasks.forEach(
    item =>
      (dates[item.scheduledDate] = {
        customStyles: {
          container: {backgroundColor: Colors.SecondaryBlue, elevation: 2},
          text: {color: 'white'},
        },
      }),
  );

  return (
    <ScrollView keyboardShouldPersistTaps={'handled'} className="bg-white">
      <StatusBar
        backgroundColor={Colors.PrimaryWhite}
        barStyle={'dark-content'}
      />

      <View className="flex-1 pb-10">
        {/* Calendar component */}
        <Calendar
          style={{marginHorizontal: RPW(2)}}
          onDayPress={day => {
            setSelectedDate(day.dateString);
          }}
          markingType="custom"
          markedDates={dates}
        />
        {/* render necessary component for a given date */}
        <View className="mt-2 mb-10" style={{marginHorizontal: RPW(4)}}>
          {/* component to render when there is no schedules for a given date */}
          {jobList.length === 0 ? (
            <View className="items-center mt-12">
              <Text>{t('No accepted jobs available!')}</Text>
            </View>
          ) : (
            <View className="mt-3">
              {/* render the schedules for a given date */}
              <ScrollView>
                {isLoading ? (
                  <View className="items-center justify-center flex-1 bg-white">
                    <ActivityIndicator
                      size="large"
                      color={Colors.PrimaryBlue}
                    />
                    <Text className="mt-2 text-primaryBlue">Loading...</Text>
                  </View>
                ) : (
                  jobList.map((item: any) => <TaskLabel item={item} />)
                )}
              </ScrollView>
            </View>
          )}
        </View>
      </View>
    </ScrollView>
  );
};
