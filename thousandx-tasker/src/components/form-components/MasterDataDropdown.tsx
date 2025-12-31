import React, {FC, useEffect, useMemo, useState} from 'react';
import {MasterData, useMasterData} from '../../common/MasterData.tsx';
import {Dropdown} from '../rneui.tsx';
import {
  type FlatListProps,
  type ImageStyle,
  type StyleProp,
  type TextProps,
  type TextStyle,
  View,
  type ViewStyle,
} from 'react-native';

export type IDropdownRef = {
  open: () => void;
  close: () => void;
};

export interface DropdownProps<T> {
  ref?:
    | React.RefObject<IDropdownRef>
    | React.MutableRefObject<IDropdownRef>
    | null
    | undefined;
  testID?: string;
  itemTestIDField?: string;
  style?: StyleProp<ViewStyle>;
  containerStyle?: StyleProp<ViewStyle>;
  placeholderStyle?: StyleProp<TextStyle>;
  selectedTextStyle?: StyleProp<TextStyle>;
  selectedTextProps?: TextProps;
  itemContainerStyle?: StyleProp<ViewStyle>;
  itemTextStyle?: StyleProp<TextStyle>;
  inputSearchStyle?: StyleProp<TextStyle>;
  iconStyle?: StyleProp<ImageStyle>;
  maxHeight?: number;
  minHeight?: number;
  fontFamily?: string;
  iconColor?: string;
  activeColor?: string;
  placeholder?: string;
  searchField?: keyof T;
  search?: boolean;
  searchPlaceholder?: string;
  disable?: boolean;
  autoScroll?: boolean;
  showsVerticalScrollIndicator?: boolean;
  dropdownPosition?: 'auto' | 'top' | 'bottom';
  flatListProps?: Omit<FlatListProps<any>, 'renderItem' | 'data'>;
  keyboardAvoiding?: boolean;
  backgroundColor?: string;
  confirmSelectItem?: boolean;
  accessibilityLabel?: string;
  itemAccessibilityLabelField?: string;
  inverted?: boolean;
  mode?: 'default' | 'modal' | 'auto';
  renderLeftIcon?: (visible?: boolean) => JSX.Element | null | undefined;
  renderRightIcon?: (visible?: boolean) => JSX.Element | null | undefined;
  renderItem?: (item: T, selected?: boolean) => JSX.Element | null | undefined;
  renderInputSearch?: (
    onSearch: (text: string) => void,
  ) => JSX.Element | null | undefined;
  onFocus?: () => void;
  onBlur?: () => void;
  searchQuery?: (keyword: string, labelValue: string) => boolean;
  onChangeText?: (search: string) => void;
  onConfirmSelectItem?: (item: T) => void;
}

type Props = {
  type: string;
  filter?: (item: MasterData) => boolean;
  value?: string;
  onChange?: (value?: string) => void;
} & DropdownProps<MasterData>;

export const MasterDataDropdown: FC<Props> = props => {
  const {value, onChange, type, filter} = props;
  const {getMasterDataType} = useMasterData();
  const [options, setOptions] = useState<MasterData[]>([]);
  const val = useMemo(
    () => (value ? getMasterDataType(type)?.[value] : undefined),
    [value, getMasterDataType, type],
  );
  useEffect(() => {
    setOptions(
      Object.values(getMasterDataType(type) ?? {}).filter(v =>
        filter ? filter(v) : true,
      ),
    );
  }, [filter, getMasterDataType, type]);
  return (
    <Dropdown
      selectedTextStyle="text-black"
      itemTextStyle="text-black"
      className="mx-1 px-3 py-2 border-gray-400 border-2 border-solid rounded-md"
      minHeight={30}
      data={options}
      labelField={'name'}
      valueField={'_id'}
      value={val}
      onChange={item => onChange?.(item._id)}
    />
  );
};

export const MasterDataDropdownAdapter: FC<Props> = props => {
  return (
    <View className="w-full flex mt-4 mb-7">
      <MasterDataDropdown {...props} />
    </View>
  );
};
