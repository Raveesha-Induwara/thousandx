import React from 'react';
import {View, Text, TouchableOpacity} from 'react-native';
import AntDesign from 'react-native-vector-icons/AntDesign';
interface HeaderProps {
  title: string;
  onPress: () => void;
}

const Header: React.FC<HeaderProps> = ({title, onPress}) => {
  return (
    <View className="bg-white flex-row pt-12 flex-initial justify-center">
      <TouchableOpacity onPress={onPress} className="ml-3 mr-2 flex-0.2">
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
            alignContent: 'center',
          }}
        />
      </TouchableOpacity>
      <Text className="right-3 text-xl font-bold text-black flex-0.5 ">
        {title}
      </Text>
    </View>
  );
};

export default Header;
