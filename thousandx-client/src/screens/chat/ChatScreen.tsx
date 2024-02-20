import {
  View,
  Text,
  SafeAreaView,
  TouchableOpacity,
  StyleSheet,
  FlatList,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import axios from 'axios';

export const ChatScreen = ({}) => {
  const [user, setUser] = useState([]);
  useEffect(() => {
    axios
      .get('https://jsonplaceholder.typicode.com/users') //http://192.168.156.85:3000/dev/api/v1/client
      .then(response => setUser(response.data))
      .catch(err => console.log(err));
  }, []);

  const dataCard = ({item}) => {
    return (
      <View className="mt-4 p-3 bg-slate-300">
        <Text style={styles.textStyle}>{item.name}</Text>
        <Text style={styles.textStyle}>{item.email}</Text>
        <Text style={styles.textStyle}>{item.username}</Text>
      </View>
    );
  };

  return (
    <SafeAreaView className="mt-5">
      <FlatList
        data={user}
        keyExtractor={item => item.id}
        renderItem={dataCard}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  textStyle: {
    color: '#000',
    fontSize: 20,
    marginHorizontal: 20,
  },
});

// const fetchData = async () => {
//   try {
//     const response = await axios.get('https://dummyjson.com/products/1');
//     console.log(response.data);
//   } catch (error) {
//     console.error(error);
//   }
// };

// {
//   /* <TouchableOpacity className="bg-slate-500 mx-20 p-5">
//         <Text className="text-primaryBlack">{user}</Text>
//       </TouchableOpacity> */
// }
