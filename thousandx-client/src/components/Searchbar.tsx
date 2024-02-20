import React, {useState} from 'react';
import {SearchBar} from '@rneui/themed';
import {StyleSheet, TouchableOpacity, View} from 'react-native';
import {Colors} from '../utils/Colors';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import FontAwesome6 from 'react-native-vector-icons/FontAwesome6';

export const SearchBarComponent = () => {
  // update input text
  const [search, setSearch] = useState('');
  const updateSearch = (text: string) => {
    setSearch(text);
  };

  const searchIcon = (
    <FontAwesome name="search" size={20} color={Colors.PrimaryBlack} />
  );

  return (
    <View>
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
      <View className="items-end mr-6 -mt-11">
        <TouchableOpacity>
          <FontAwesome6 name="sliders" size={25} color={Colors.PrimaryBlack} />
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
