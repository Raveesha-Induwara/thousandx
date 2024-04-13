import React, {useState} from 'react';
import {SearchBar} from '@rneui/themed';
import {StyleSheet, TouchableOpacity, View} from 'react-native';
import {Colors} from '../utils/Colors';
import AntDesign from 'react-native-vector-icons/AntDesign';
import FontAwesome6 from 'react-native-vector-icons/FontAwesome6';
import {useNav} from '../navigation/RootNavigation';

export const SearchBarComponent = () => {
  const navigation = useNav();
  const [searchText, setSearchText] = useState('');
  // update input text
  const updateSearch = (text: string) => {
    setSearchText(text);
  };

  const searchIcon = (
    <AntDesign
      name="search1"
      size={20}
      color={searchText.length > 0 ? Colors.PrimaryBlue : Colors.PrimaryBlack}
    />
  );

  return (
    <View>
      <SearchBar
        placeholder="Search"
        placeholderTextColor={Colors.SecondaryGrey}
        value={searchText}
        onChangeText={updateSearch}
        inputMode="text"
        round={true}
        lightTheme={true}
        searchIcon={searchIcon}
        containerStyle={styles.SearchBarContainerStyle}
        inputStyle={styles.SearchInputText}
        leftIconContainerStyle={styles.SearchIcon}
        onSubmitEditing={() => {
          navigation.navigate('Explore', {
            mainCategory: searchText,
            subCategory: searchText,
          });
          setSearchText('');
        }}
        returnKeyType="search"
      />
      <View className="items-end mr-6 -mt-11">
        <TouchableOpacity
          onPress={() => {
            navigation.navigate('Service_Filter');
          }}>
          <FontAwesome6 name="sliders" size={25} color={Colors.PrimaryGrey} />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  SearchBarContainerStyle: {
    backgroundColor: Colors.PrimaryWhite,
    borderBottomColor: 'transparent',
    borderTopColor: 'transparent',
  },
  SearchInputText: {
    color: Colors.PrimaryBlack,
    fontSize: 18,
  },
  SearchIcon: {
    marginLeft: 15,
  },
});
