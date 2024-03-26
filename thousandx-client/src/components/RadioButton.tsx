import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import React, {useState} from 'react';
import {Colors} from '../utils/Colors'; // Importing Colors from external file

// Interface for RadioButtonProps to define the props it receives
interface RadioButtonProps {
    data: any; // Data prop
}

// RadioButton functional component
export const RadioButton: React.FC<RadioButtonProps> = ({data}) => {
    // State to manage the selected radio button
    const [selectedRadio, setSelectedRadio] = useState(data[0].id); // Initializing with the first item's id

    return (
        <View>
            {/* Mapping through data to render radio buttons */}
            {data.map((item) => 
                <TouchableOpacity key={item.id} onPress={() => setSelectedRadio(item.id)}>
                    <View className="flex flex-row justify-start space-x-4">
                        {/* Radio button view */}
                        <View style={styles.radio}>
                            {/* Conditional rendering of radio button background */}
                            {selectedRadio == item.id ? <View style={styles.radioBg}></View> : null}
                        </View>
                        <View className="flex flex-col divide-y divide-black">
                            <View className="pb-5 ">
                                {/* Displaying text values */}
                                <Text className="text-lg text-black">{item.value1},{item.value2},{item.value3},{item.value4},{item.value5}</Text>
                            </View>
                        </View>
                    </View>
                </TouchableOpacity>
            )}
        </View>
    );
};

// Styles for radio button and its background
const styles = StyleSheet.create({
    radio: {
        width: 24,
        height: 24,
        borderWidth: 2,
        borderColor: Colors.PrimaryBlue, // Using PrimaryBlue color from Colors
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center'
    },
    radioBg: {
        backgroundColor: Colors.PrimaryBlue, // Using PrimaryBlue color from Colors
        width: 14,
        height: 14,
        borderRadius: 20
    }
});
