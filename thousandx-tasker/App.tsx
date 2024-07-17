import React, {FC, useCallback, useEffect} from 'react';
import {ButtonProps, createTheme, ThemeProvider} from '@rneui/themed';
import {LogBox} from 'react-native';
import {useColorScheme} from 'nativewind';
import {RootNavigator} from './src/navigation/RootNavigator';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {ConnectionProvider} from '@sezenta/react-native-connection';
import {Platform, StatusBar} from 'react-native';
import {FormConfigProvider} from './src/components/form-components/FormConfigProvider';
import {EventContextProvider} from './src/components/form/lib/EventContext';
import './src/assets/i18n/i18n';
import {API_BASE, LOG_NETWORK} from '@env';
import {MasterDataProvider} from './src/common/MasterData';
import messaging from '@react-native-firebase/messaging';
import PushNotification, {Importance} from 'react-native-push-notification';
import {LogBox} from 'react-native';

console.log('API_URL', API_BASE);
console.log('LOG_NETWORK', LOG_NETWORK);

export const FONT_FAMILY = 'Poppins';

const handleIncomingNotification = async () => {
  messaging().onMessage(async remoteMessage => {
    // Alert.alert(JSON.stringify(remoteMessage))
    const key = Date.now().toString();
    PushNotification.createChannel(
      {
        channelId: key, // (required)
        channelName: 'My channel', // (required)
        channelDescription: 'A channel to categorise your notifications', // (optional) default: undefined.
        playSound: true, // (optional) default: true
        soundName: 'default', // (optional) See `soundName` parameter of `localNotification` function
        importance: Importance.HIGH, // (optional) default: Importance.HIGH. Int value of the Android notification importance
        vibrate: true, // (optional) default: true. Creates the default vibration pattern if true.
      },
      created => console.log(`createChannel returned '${created}'`), // (optional) callback returns whether the channel was created, false means it already existed.
    );

    PushNotification.localNotification({
      channelId: key,
      title: 'Local message',
      message: remoteMessage.notification?.body,
    });
  });

  messaging().setBackgroundMessageHandler(async remoteMessage => {
    console.log('Message in background', remoteMessage);
  });
};

const theme = createTheme({
  lightColors: {
    primary: '#001899',
    secondary: '#4169e1',
    white: '#fff',
    black: '#000',
    grey0: '#767676',
    error: '#FFA500',
    //info: '#BDFEF2',
    background: '#fff',
  },
  darkColors: {
    primary: '#001899',
    secondary: '#4169e1',
    white: '#fff',
    black: '#000',
    grey0: '#767676',
    error: '#C62B3B',
    //info: '#BDFEF2',
    background: '#fff',
  },
  mode: 'light',
  components: {
    Button: (
      props: ButtonProps & {
        white?: boolean;
        error?: boolean;
        secondary?: boolean;
        default?: boolean;
        secondaryTextColor?: string;
      },
      themeColor,
    ) => ({
      titleStyle: {
        paddingHorizontal: 5,
        fontFamily: FONT_FAMILY,
        fontWeight: '500',
        lineHeight: 25,
        color: props.secondary
          ? props.secondaryTextColor || themeColor.colors.white
          : props.white
          ? themeColor.colors.secondary
          : props.error
          ? themeColor.colors.white
          : themeColor.colors.white,
        fontSize: props.size === 'sm' ? 14 : 18,
        marginTop: Platform.OS === 'ios' ? 3 : 0,
      },
      buttonStyle: {
        borderRadius: 5,
        borderWidth: 0,
        borderColor: themeColor.colors.secondary,
        backgroundColor: props.secondary
          ? themeColor.colors.secondary
          : props.error
          ? themeColor.colors.error
          : props.white
          ? themeColor.colors.white
          : themeColor.colors.secondary,
      },
    }),
    ButtonGroup: {
      textStyle: {fontFamily: FONT_FAMILY},
      buttonStyle: {
        borderRadius: 8,
      },
      containerStyle: {
        borderWidth: 0,
        backgroundColor: 'transparent',
      },
      innerBorderStyle: {color: 'transparent'},
    },
    Input: {
      style: {
        fontFamily: FONT_FAMILY,
        paddingHorizontal: 6,
        marginBottom: Platform.OS === 'ios' ? 10 : 0,
      },
      labelStyle: {
        fontFamily: FONT_FAMILY,
        color: '#000',
      },
      errorStyle: {
        fontSize: 16,
      },
    },
    Text: {
      style: {
        fontSize: 16,
        lineHeight: 24,
        fontFamily: FONT_FAMILY,
      },
      h1Style: {
        lineHeight: 60,
        fontFamily: FONT_FAMILY,
      },
      h2Style: {
        lineHeight: 51,
        fontFamily: FONT_FAMILY,
      },
      h3Style: {
        lineHeight: 42,
        fontFamily: FONT_FAMILY,
      },
      h4Style: {
        lineHeight: 33,
        fontFamily: FONT_FAMILY,
      },
    },
    Icon: {
      iconStyle: {
        alignSelf: 'flex-start',
      },
    },
    ListItem: {
      containerStyle: {
        backgroundColor: '#2C2C2E',
        borderRadius: 15,
      },
    },
    ListItemTitle: {
      style: {
        fontFamily: FONT_FAMILY,
      },
    },
    CheckBox: {
      fontFamily: FONT_FAMILY,
      textStyle: {
        fontWeight: '500',
        lineHeight: 18,
      },
      containerStyle: {
        backgroundColor: 'transparent',
      },
    },
  },
});

const App: FC = () => {
  LogBox.ignoreAllLogs();
  const {colorScheme, setColorScheme} = useColorScheme();
  LogBox.ignoreAllLogs();

  useEffect(() => {
    StatusBar.setBarStyle(
      colorScheme === 'light' ? 'dark-content' : 'light-content',
    );
    if (Platform.OS === 'android') {
      StatusBar.setBackgroundColor(colorScheme === 'light' ? '#fff' : '#000');
      StatusBar.setTranslucent(true);
    }
    handleIncomingNotification();
  }, [colorScheme]);

  // useEffect(() => {
  //   setColorScheme('dark');
  // }, [setColorScheme]);

  // const getSession = useCallback(async () => {
  //   return await AsyncStorage.getItem('@auth-session');
  // }, []);
  //
  // const setSession = useCallback(async (session: string | null) => {
  //   if (session) {
  //     await AsyncStorage.setItem('@auth-session', session);
  //   } else {
  //     await AsyncStorage.removeItem('@auth-session');
  //   }
  // }, []);

  const userIdProvider = useCallback((u: any) => 'default', []);
  return (
    <EventContextProvider>
      <ConnectionProvider
        baseUrl={API_BASE}
        profile="default"
        userId={userIdProvider}
        logEnabled={LOG_NETWORK === 'true'}>
        <ThemeProvider theme={theme}>
          <SafeAreaProvider>
            <MasterDataProvider>
              <FormConfigProvider>
                <RootNavigator />
              </FormConfigProvider>
            </MasterDataProvider>
          </SafeAreaProvider>
        </ThemeProvider>
      </ConnectionProvider>
    </EventContextProvider>
  );
};
export default App;
