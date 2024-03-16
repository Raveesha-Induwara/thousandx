import {
  StyleSheet,
  Text,
  View,
  useColorScheme,
  TouchableOpacity,
} from 'react-native';
import React, {useState} from 'react';

const Settings = () => {
  const systemColorScheme = useColorScheme();
  const [selectedColorScheme, setSelectedColorScheme] = useState<
    'light' | 'dark' | null
  >(null);

  const colorScheme = selectedColorScheme || systemColorScheme;

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: colorScheme === 'light' ? '#fff' : '#000',
    },
    text: {
      color: colorScheme === 'light' ? '#000' : '#fff',
      fontSize: 20,
    },
  });

  const handleSelectColorScheme = (newColorScheme: 'light' | 'dark') => {
    setSelectedColorScheme(newColorScheme);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Settings</Text>
      <TouchableOpacity onPress={() => handleSelectColorScheme('light')}>
        <Text style={{color: '#000', fontSize: 16, marginTop: 10}}>
          Select Light Theme
        </Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={() => handleSelectColorScheme('dark')}>
        <Text style={{color: '#fff', fontSize: 16, marginTop: 10}}>
          Select Dark Theme
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default Settings;
