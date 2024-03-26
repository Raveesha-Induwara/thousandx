import React from 'react';
import {View, Text, TouchableOpacity} from 'react-native';
import AntDesign from 'react-native-vector-icons/AntDesign';
interface HeaderProps {
  title: string;
  onPress: () => void;
}

const Header: React.FC<HeaderProps> = ({title, onPress}) => {
  return (
    <View className="bg-white flex-row pt-12 flex-initial items-center justify-center">
      <TouchableOpacity onPress={onPress} className=" mr-2 right-8 flex-0.2 ">
        <AntDesign
          name="arrowleft"
          size={25}
          // Inline Css added Unable to add Tailwind Css
          // eslint-disable-next-line react-native/no-inline-styles
          style={{
            width: 30,
            height: 30,
            right: 50,
            color: 'black',
          }}
        />
      </TouchableOpacity>
      <Text className=" text-xl font-bold text-black right-8 ">{title}</Text>
    </View>
  );
};

export default Header;
