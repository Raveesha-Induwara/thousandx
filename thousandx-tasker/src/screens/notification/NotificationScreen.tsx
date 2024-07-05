import {
    ActivityIndicator,
    Dimensions,
    StatusBar,
    Text,
    View,
  } from 'react-native';
  import React, {useCallback, useEffect, useState} from 'react';
  import {Colors} from '../../utils/Colors';
  import {Notification} from '../../components/notification/Notification';
  // import NotificationData from '../../data/notificationData';
  import {ScrollView} from '../../components/rneui';
  import {useConnection, useUser} from '@sezenta/react-native-connection';
  
  // Get screen dimension
  const screenWidth = Dimensions.get('window').width;
  
  // RPW is a function to set responsive width
  const RPW = (percentage: number) => {
    return (percentage / 100) * screenWidth;
  };
  
  export const NotificationScreen = () => {
    const user = useUser();
    const connection = useConnection();
    const [isLoading, setIsLoading] = useState<boolean>(true); // Loading state for initial data fetch
  
    const [notificationList, setNotificationList] = useState<Array<any>>([
      {
        id: '',
        clientID: '',
        notification: [],
      },
    ]);
  
    const getnotificationHistory = useCallback(async () => {
      try {
        const res = connection.get(
          `notification/notification-tasker/${user._id}`,
        );
        res.then(response => {
          console.log(response);
          setNotificationList(response.data);
        });
  
        setIsLoading(false);
      } catch (error) {}
    }, [connection]);
  
    useEffect(() => {
      getnotificationHistory();
    }, [user]);
  
    console.log('Notification History List', notificationList);
    console.log('Notification History List 2', notificationList[0]?.notification);
  
    // const getDate = (date: string) => {
    //   const months = [
    //     'Jan',
    //     'Feb',
    //     'Mar',
    //     'Apr',
    //     'May',
    //     'June',
    //     'July',
    //     'Aug',
    //     'Sep',
    //     'Oct',
    //     'Nov',
    //     'Dec',
    //   ];
  
    //   const d = new Date(); // Feb 14 2024
    //   const today = `${months[d.getMonth()]} ${d.getDate()} ${d.getFullYear()}`;
    //   const yesterday = `${months[d.getMonth()]} ${
    //     d.getDate() - 1
    //   } ${d.getFullYear()}`;
  
    //   if (today === date) {
    //     return 'Today';
    //   } else if (yesterday === date) {
    //     return 'Yesterday';
    //   }
    //   return date;
    // };
  
    const formatDate = (dateString: string) => {
      const date = new Date(dateString);
      const options: Intl.DateTimeFormatOptions = {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      };
      return date.toLocaleDateString('en-US', options);
    };
  
    const getDate = (date: string) => {
      const d = new Date();
      const today = d.toISOString().split('T')[0];
      const yesterday =
        new Date(d.setDate(d.getDate() - 1)).toISOString().split('T')[0]
  
      if (today === date) {
        return 'Today';
      } else if (yesterday === date) {
        return 'Yesterday';
      }
      return formatDate(date);
    };
  
    // Render loading indicator while initial data is loading
    if (isLoading) {
      return (
        <View className="items-center justify-center flex-1 bg-white">
          <ActivityIndicator size="large" color={Colors.PrimaryBlue} />
          <Text className="mt-2 text-primaryBlue">Loading...</Text>
        </View>
      );
    } else {
      return notificationList[0]?.notification === undefined ? (
        <View className="items-center justify-center flex-1 bg-white">
          <Text className=" text-primaryBlue">No notifications yet.</Text>
        </View>
      ) : (
        <View className="flex-1">
          <StatusBar
            backgroundColor={Colors.PrimaryWhite}
            barStyle={'dark-content'}
          />
          <ScrollView className="flex-grow bg-primaryWhite">
            {/* Display notification list */}
            <View style={{marginHorizontal: RPW(6)}}>
              <ScrollView className="mt-8" showsVerticalScrollIndicator={false}>
                {notificationList[0]?.notification.reverse().map((item: any) => (
                  <View className="mb-5" key={item.id}>
                    <View className="mb-5 place-self-center">
                      <Text className="text-primaryGrey text-sm font-semibold ">
                        {getDate(item.date)}
                      </Text>
                    </View>
                    <Notification
                      title={item.title}
                      message={item.message}
                      time={item.time}
                    />
                  </View>
                ))}
              </ScrollView>
            </View>
          </ScrollView>
        </View>
      );
    }
  };