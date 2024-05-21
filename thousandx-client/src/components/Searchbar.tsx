import React, {useState} from 'react';
import {SearchBar} from '@rneui/themed';
import {
  Dimensions,
  StyleSheet,
  TouchableNativeFeedback,
  View,
} from 'react-native';
import {Colors} from '../utils/Colors';
import AntDesign from 'react-native-vector-icons/AntDesign';
import FontAwesome6 from 'react-native-vector-icons/FontAwesome6';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import {useNav} from '../navigation/RootNavigation';

// Get screen dimension
const screenWidth = Dimensions.get('window').width;
const RPW = (percentage: number) => {
  return (percentage / 100) * screenWidth;
};

export const SearchBarComponent = () => {
  const navigation = useNav();
  const [searchText, setSearchText] = useState('');
  // update input text
  const updateSearch = (text: string) => {
    setSearchText(text);
  };

  const searchIcon =
    searchText.length === 0 ? (
      <AntDesign name="search1" size={20} color={Colors.PrimaryBlack} />
    ) : (
      <FontAwesome name="search" size={20} color={Colors.SecondaryBlue} />
    );

  // const cancelIcon = (
  //   <AntDesign name="close" size={20} color={Colors.SecondaryBlue} />
  // );

  return (
    <View className="flex-row items-center">
      <View style={{width: RPW(77)}}>
        <SearchBar
          placeholder="Search"
          placeholderTextColor={Colors.SecondaryGrey}
          value={searchText}
          onChangeText={updateSearch}
          inputMode="text"
          round={true}
          lightTheme={true}
          searchIcon={searchIcon}
          // clearIcon={cancelIcon}
          containerStyle={styles.SearchBarContainerStyle}
          inputStyle={styles.SearchInputText}
          leftIconContainerStyle={styles.SearchIcon}
          onSubmitEditing={() => {
            navigation.navigate('Explore', {
              mainCategory: searchText.length > 0 ? searchText : 'All',
              subCategory: searchText.length > 0 ? searchText : 'All',
            });
            setSearchText('');
          }}
          returnKeyType="search"
        />
      </View>
      <TouchableNativeFeedback
        onPress={() => {
          navigation.navigate('Service_Filter');
        }}>
        <View className="p-3 rounded-lg bg-secondaryBlue items-center">
          <FontAwesome6 name="sliders" size={25} color={Colors.PrimaryWhite} />
        </View>
      </TouchableNativeFeedback>
    </View>
  );
};

const styles = StyleSheet.create({
  SearchBarContainerStyle: {
    marginLeft: -7,
    backgroundColor: Colors.PrimaryWhite,
    borderBottomColor: 'transparent',
    borderTopColor: 'transparent',
  },
  SearchInputText: {
    height: 50,
    color: Colors.PrimaryBlack,
    fontSize: 18,
  },
  SearchIcon: {
    marginLeft: 15,
  },
});
