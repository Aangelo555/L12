import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { datasource } from './Data.js';

const Add = ({ navigation }) => {
    const [name, setName] = useState('');
    const [img, setImg] = useState('');
    const [type, setType] = useState('GPUS');

    return (
        <View style={styles.container}>
            <Text style={styles.label}>Part Name:</Text>
            <TextInput
                style={styles.input}
                value={name}
                onChangeText={setName}
            />

            <Text style={styles.label}>Image URL:</Text>
            <TextInput
                style={styles.input}
                value={img}
                onChangeText={setImg}
            />

            <Text style={styles.label}>Category:</Text>
            <Picker
                selectedValue={type}
                onValueChange={(itemValue) => setType(itemValue)}
            >
                <Picker.Item label="GPUS" value="GPUS" />
                <Picker.Item label="CPUS" value="CPUS" />
            </Picker>

            <Button
                title="Submit"
                onPress={() => {
                    let item = { name: name, img: img };
                    let indexnum = 1;
                    if (type === 'GPUS') {
                        indexnum = 0;
                    }
                    datasource[indexnum].data.push(item);
                    navigation.navigate('Home');
                }}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 15,
        marginTop: 40,
    },
    label: {
        fontWeight: 'bold',
        marginTop: 10,
    },
    input: {
        borderWidth: 1,
        padding: 8,
        marginVertical: 8,
    },
});

export default Add;