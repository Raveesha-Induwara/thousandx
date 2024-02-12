import React from 'react';
import {View, Text, TouchableOpacity} from 'react-native';
import AntDesign from 'react-native-vector-icons/AntDesign';

const HeaderMyProfile = ({title, onPress}) => {
  return (
    <View className="bg-primaryBlue flex-row pt-12 flex-initial">
      <TouchableOpacity onPress={onPress} className="ml-3 mr-2">
        <AntDesign
          name="arrowleft"
          size={25}
          // Inline Css added Unable to add Tailwind Css
          // eslint-disable-next-line react-native/no-inline-styles
          style={{
            width: 30,
            height: 30,
            left: 20,
            color: 'white',
            alignContent: 'center',
          }}
        />
      </TouchableOpacity>
      <Text className="left-28 text-xl font-bold text-white ">{title}</Text>
    </View>
  );
};

export default HeaderMyProfile;
