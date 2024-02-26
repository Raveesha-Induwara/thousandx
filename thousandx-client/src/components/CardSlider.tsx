import {
  View,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Dimensions,
  Image,
} from 'react-native';
import React, {useRef, useState} from 'react';
import OfferCardImages from '../data/offerCardData';
import {Colors} from '../utils/Colors';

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

interface OfferCardImagesProps {
  id: string;
  imageLink: string;
}

const viewConfigRef = {viewAreaCoveragePercentThreshold: 95};

export const CardSlider = () => {
  let flatListRef = useRef<FlatList<OfferCardImagesProps> | null>();
  const [currentIndex, setCurrentIndex] = useState(0);

  //only needed if you want to know the index
  const onViewRef = useRef(({changed}: {changed: any}) => {
    if (changed[0].isViewable) {
      setCurrentIndex(changed[0].index);
    }
  });
  const scrollToIndex = (index: number) => {
    flatListRef.current?.scrollToIndex({animated: true, index: index});
  };

  return (
    <View>
      {/* Carousel FlatList */}
      <FlatList
        className="mt-4 bg-primaryLightGrey"
        horizontal={true}
        showsHorizontalScrollIndicator={false}
        pagingEnabled={true}
        snapToInterval={screenWidth}
        snapToAlignment="center"
        decelerationRate="normal"
        data={OfferCardImages}
        renderItem={({item}) => {
          return <Image source={item.imageLink} style={styles.Image} />;
        }}
        keyExtractor={(item, index) => index.toString()}
        ref={ref => {
          flatListRef.current = ref;
        }}
        viewabilityConfig={viewConfigRef}
        onViewableItemsChanged={onViewRef.current}
      />

      {/* pagination dots */}
      <View className="flex-row justify-center my-5">
        {OfferCardImages.map(({}, index: number) => (
          <TouchableOpacity
            className="w-2 h-2 mx-1 bg-primaryBlue rounded-full"
            key={index.toString()}
            style={[
              {
                backgroundColor:
                  index === currentIndex
                    ? Colors.PrimaryBlack
                    : Colors.SecondaryGrey,
              },
            ]}
            onPress={() => scrollToIndex(index)}
          />
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  Image: {
    marginHorizontal: RPW(5),
    width: RPW(90),
    height: RPH(25),
    borderRadius: 12,
    resizeMode: 'cover',
  },
});
