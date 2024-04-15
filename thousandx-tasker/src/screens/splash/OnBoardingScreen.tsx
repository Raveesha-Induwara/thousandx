import React from 'react';
import {Dimensions, StyleSheet, Image} from 'react-native';
import {Button, View} from '../../components/rneui';
import Onboarding from 'react-native-onboarding-swiper';
import {useNav} from '../../navigation/RootNavigation';
import {Colors} from '../../utils/Colors';
import classNames from 'classnames';
import {FONT_FAMILY} from '../../../App';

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
    title={'Next'}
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
              source={require('../../assets/app-images/onboarding-1.jpg')}
              style={styles.ImageStyles}
            />
          ),
          title: 'Show your business to 1000+ ready customers.....',
          subtitle:
            'Are you struggling with the finding customers, or have an issue with your visibility and accessibility? well, we got you covered!',
        },
        {
          backgroundColor: Colors.PrimaryWhite,
          image: (
            <Image
              source={require('../../assets/app-images/onboarding-2.jpg')}
              style={styles.ImageStyles}
            />
          ),
          title:
            'Unlock your business potential, Build, grow, and excel with ease',
          subtitle:
            'Our platform is designed to simplify business operations for service providers, offering seamless tools to expand your business while fostering a dedicated customer base.',
        },
        {
          backgroundColor: Colors.PrimaryWhite,
          image: (
            <Image
              source={require('../../assets/app-images/onboarding-3.jpg')}
              style={styles.ImageStyles}
            />
          ),
          title:
            'Empowering service providers to thrive and connect with customers seamlessly',
          subtitle:
            'We equip service providers with tools for seamless engagement and operations, connecting your services with your audience effortlessly.',
        },
        // {
        //   backgroundColor: Colors.PrimaryWhite,
        //   image: (
        //     <Image
        //       source={require('../../assets/app-images/onboarding-4.png')}
        //       style={styles.ImageStyles}
        //     />
        //   ),
        //   title:
        //     'Empower providers with tools for seamless customer connections.',
        //   subtitle:
        //     'Ascend to new business heights, fostering enduring customer relationships efficiently',
        // },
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
    width: RPW(85),
    height: RPH(40),
    resizeMode: 'contain',
  },
  TitleStyles: {
    marginTop: -20,
    fontSize: 20,
    fontWeight: 'bold',
    lineHeight: 28,
    color: Colors.PrimaryBlack,
    fontFamily: FONT_FAMILY,
  },
  SubTitleStyles: {
    marginTop: 10,
    fontSize: 16,
    fontWeight: 'normal',
    lineHeight: 24,
    color: Colors.PrimaryBlack,
    fontFamily: FONT_FAMILY,
  },
});
