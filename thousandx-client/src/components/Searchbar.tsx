import React, {useState} from 'react';
import {SearchBar} from '@rneui/themed';
import {StyleSheet} from 'react-native';
import {Colors} from '../utils/Colors';
import FontAwesome from 'react-native-vector-icons/FontAwesome';

export const SearchBarComponent = () => {
  const [search, setSearch] = useState('');
  const updateSearch = (text: string) => {
    setSearch(text);
  };

  const searchIcon = (
    <FontAwesome name="search" size={20} color={Colors.PrimaryBlack} />
  );

  return (
    <SearchBar
      placeholder="Search"
      placeholderTextColor={Colors.SecondaryGrey}
      value={search}
      onChangeText={updateSearch}
      inputMode="text"
      round={true}
      lightTheme={true}
      searchIcon={searchIcon}
      containerStyle={styles.SearchBarContainerStyle}
      inputStyle={styles.SearchInputText}
      leftIconContainerStyle={styles.SearchIcon}
    />
  );
};

const styles = StyleSheet.create({
  SearchBarContainerStyle: {
    backgroundColor: Colors.PrimaryWhite,
    height: 60,
    borderBottomColor: 'transparent',
    borderTopColor: 'transparent',
    zIndex: 0,
  },
  SearchInputText: {
    color: '#000',
    fontSize: 18,
  },
  SearchIcon: {
    marginLeft: 15,
  },
});
