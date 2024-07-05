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
import Arrow from 'react-native-vector-icons/MaterialIcons';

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
  const [selectedDate, setSelectedDate] = useState(todayDate);
  const [jobList, setJobList] = useState<Array<any>>([]);
  const [tasksDates, setTasksDates] = useState<Array<any>>([]);

  useFocusEffect(
    useCallback(() => {
      const fetchData = async () => {
        setLoading(true);
        try {
          if (user) {
            // Get all accepted booking under selected date
            const res = await connection.get(
              `bookings/accepted/tasker/${user._id}/${selectedDate}`,
            );
            setJobList(res.data);
            // Get all accepted tasks dates of the tasker
            const res2 = await connection.get(
              `bookings/ongoing/dates/tasker/${user._id}`,
            );
            setTasksDates(res2.data);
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

  // Collection of dates that have to be marked. Default = {}
  let dates: any = {};
  // Mark the dates of the ongoing tasks with custom styles
  tasksDates.forEach(
    item =>
      (dates[item.scheduledDate] = {
        customStyles: {
          container: {backgroundColor: Colors.SecondaryBlue, elevation: 2},
          text: {color: 'white'},
        },
      }),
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
  const getToken = useCallback(async () => {
    console.log('Token2');
    const token = await messaging().getToken();
    console.log('Token', token);
    console.log('User ID', user._id);
    const res2 = await connection.post(
      'notification/fcm-token/',
      JSON.stringify({userID: user._id, fcmToken: token}),
    );
    console.log('fcm token data', res2.data);

    const res3 = await connection.get(`notification/fcm-token/${user._id}`);
    console.log('User fcm token', res3.data[0].tokens);
  }, [connection, user]);

  useEffect(() => {
    requestUserPermission();
    getToken();
  }, [getToken, user]);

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

  return (
    <ScrollView keyboardShouldPersistTaps={'handled'} className="bg-white">
      <StatusBar
        backgroundColor={Colors.PrimaryWhite}
        barStyle={'dark-content'}
      />

      <View className="flex-1 pb-10">
        {/* Calendar component */}
        <Calendar
          //style={{marginHorizontal: RPW(2)}}
          onDayPress={(day: any) => {
            setSelectedDate(day.dateString);
          }}
          markedDates={{
            [selectedDate]: {
              selected: true,
              disableTouchEvent: true,
              selectedColor: 'orange',
            },
            ...dates,
          }}
          markingType="custom"
          renderArrow={(direction: string) =>
            direction === 'right' ? (
              <Arrow
                name="keyboard-arrow-right"
                size={30}
                color={Colors.SecondaryBlue}
              />
            ) : (
              <Arrow
                name="keyboard-arrow-left"
                size={30}
                color={Colors.SecondaryBlue}
              />
            )
          }
          firstDay={1} // If firstDay=1 week starts from Monday.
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
