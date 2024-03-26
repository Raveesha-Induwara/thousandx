import React from 'react';
import {Dimensions, StyleSheet, Image} from 'react-native';
import {Button, View} from '../../components/rneui';
import Onboarding from 'react-native-onboarding-swiper';
import {useNav} from '../../navigation/RootNavigation';
import {Colors} from '../../utils/Colors';
import classNames from 'classnames';

// Get screen dimension
const screenHeight = Dimensions.get('window').height;
const screenWidth = Dimensions.get('window').width;

// RPH ans RPW are functions to set responsive width and height
const RPH = (percentage: number) => {
  return (percentage / 100) * screenHeight;
};
const RPW = (percentage: number) => {
  return (percentage / 100) * screenWidth;
};

const backgroundColor = (isLight: boolean) =>
  isLight ? Colors.SecondaryBlue : Colors.PrimaryWhite;
const color = (isLight: boolean) => backgroundColor(!isLight);

const Done = ({isLight, ...props}: any) => (
  <Button
    title={'Done'}
    buttonStyle={{
      backgroundColor: backgroundColor(isLight),
    }}
    containerStyle={{
      marginHorizontal: RPW(10),
      width: RPW(23),
    }}
    titleStyle={{color: color(isLight)}}
    {...props}
  />
);

const Next = ({isLight, nextLabel, ...props}: any) => (
  <Button
    title={'Next'}
    buttonStyle={{
      backgroundColor: backgroundColor(isLight),
    }}
    containerStyle={{
      marginHorizontal: RPW(10),
      width: RPW(23),
    }}
    titleStyle={{color: color(isLight)}}
    {...props}>
    {nextLabel}
  </Button>
);

const Skip = ({skipLabel, ...props}: any) => (
  <Button
    title={'Skip'}
    // eslint-disable-next-line react-native/no-inline-styles
    buttonStyle={{
      borderWidth: 1,
      borderColor: Colors.PrimaryGrey,
      backgroundColor: Colors.PrimaryWhite,
    }}
    // eslint-disable-next-line react-native/no-inline-styles
    containerStyle={{
      marginHorizontal: RPW(10),
      width: RPW(23),
    }}
    titleStyle={{color: Colors.PrimaryGrey}}
    {...props}>
    {skipLabel}
  </Button>
);

const Dots = ({selected}: any) => {
  return (
    <View
      className={classNames('h-2 w-2 mx-1 rounded-full bg-primaryGrey', {
        'bg-secondaryBlue': selected,
      })}
    />
  );
};

export const OnboardingScreen = () => {
  const navigation = useNav();

  return (
    <Onboarding
      onSkip={() => navigation.navigate('Welcome')}
      onDone={() => navigation.navigate('Welcome')}
      bottomBarColor={Colors.PrimaryWhite}
      bottomBarHeight={RPH(15)}
      bottomBarHighlight={true}
      // Custom Components Properties
      DoneButtonComponent={Done}
      SkipButtonComponent={Skip}
      NextButtonComponent={Next}
      DotComponent={Dots}
      // Page Styles
      containerStyles={styles.ContainerStyle}
      //imageContainerStyles={styles.ImageContainerStyles}
      titleStyles={styles.TitleStyles}
      subTitleStyles={styles.SubTitleStyles}
      pages={[
        {
          backgroundColor: Colors.PrimaryWhite,
          image: (
            <Image
              source={require('../../assets/app-images/onBoardScreen-1.png')}
              style={styles.ImageStyles}
            />
          ),
          title: 'Find High Quality Service Providers Near You',
          subtitle:
            'Without leaving the comfort of your home you can discover and book services in your location..',
        },
        {
          backgroundColor: Colors.PrimaryWhite,
          image: (
            <Image
              source={require('../../assets/app-images/onBoardScreen-1.png')}
              style={styles.ImageStyles}
            />
          ),
          title: 'View Artisans profiles to see their works with ease',
          subtitle:
            'Are you a customer that loves to see the works of service providers for trust reason we have you covered...',
        },
        {
          backgroundColor: Colors.PrimaryWhite,
          image: (
            <Image
              source={require('../../assets/app-images/onBoardScreen-1.png')}
              style={styles.ImageStyles}
            />
          ),
          title:
            'Discover top-tier service providers in your area without lifting a finger',
          subtitle:
            'From the comfort of your home, find and book high-quality services tailored to your needs.',
        },
      ]}
    />
  );
};

const styles = StyleSheet.create({
  ContainerStyle: {
    flex: 1,
    paddingHorizontal: RPW(10),
    backgroundColor: Colors.PrimaryWhite,
  },
  ImageStyles: {
    width: RPW(70),
    height: RPH(20),
    resizeMode: 'cover',
  },
  TitleStyles: {
    marginTop: -15,
    fontSize: 20,
    fontWeight: 'bold',
    lineHeight: 28,
    color: Colors.PrimaryBlack,
  },
  SubTitleStyles: {
    marginTop: 15,
    fontSize: 18,
    fontWeight: 'normal',
    lineHeight: 24,
    color: Colors.PrimaryBlack,
  },
});
