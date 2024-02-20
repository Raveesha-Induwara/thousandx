import React, {useState} from 'react';
import {StyleSheet, View} from 'react-native';
import {Dropdown} from 'react-native-element-dropdown';
import {Colors} from '../utils/Colors';

interface DropDownProps {
  height: number;
  placeHolderText: string;
  dataSet: Array<object>;
}

export const DropdownComponent: React.FC<DropDownProps> = ({
  height,
  placeHolderText,
  dataSet,
}) => {
  const [value, setValue] = useState(null);
  const [isFocus, setIsFocus] = useState(false);

  return (
    <View className="flex-1 bg-primaryWhite">
      <Dropdown
        style={[styles.dropdown, isFocus && {borderColor: Colors.PrimaryBlue}]}
        containerStyle={styles.containerStyle}
        placeholderStyle={styles.placeholderStyle}
        selectedTextStyle={styles.selectedTextStyle}
        activeColor={Colors.PrimaryGrey}
        itemTextStyle={styles.itemTextStyle}
        iconStyle={styles.iconStyle}
        data={dataSet}
        maxHeight={height}
        labelField="label"
        valueField="value"
        placeholder={!isFocus ? placeHolderText : '...'}
        value={value}
        onFocus={() => setIsFocus(true)}
        onBlur={() => setIsFocus(false)}
        onChange={item => {
          setValue(item.value);
          setIsFocus(false);
        }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  dropdown: {
    height: 50,
    borderColor: Colors.SecondaryGrey,
    borderWidth: 2,
    borderRadius: 8,
    paddingHorizontal: 8,
  },
  containerStyle: {
    backgroundColor: Colors.PrimaryLightGrey,
  },
  label: {
    position: 'absolute',
    backgroundColor: Colors.PrimaryWhite,
    left: 22,
    top: 8,
    zIndex: 999,
    paddingHorizontal: 8,
    fontSize: 14,
  },
  placeholderStyle: {
    marginLeft: 5,
    fontSize: 18,
    color: Colors.PrimaryBlack,
  },
  selectedTextStyle: {
    marginLeft: 5,
    fontSize: 18,
    fontWeight: '700',
    color: Colors.PrimaryBlack,
  },
  itemTextStyle: {
    fontSize: 16,
    color: Colors.PrimaryBlack,
  },
  iconStyle: {
    width: 30,
    height: 30,
    tintColor: Colors.PrimaryBlack,
  },
});
