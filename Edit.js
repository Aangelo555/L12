import React, { useState } from 'react';
import { View, Text, TextInput, Button, Alert, StyleSheet } from 'react-native';
import { datasource } from './Data.js';

const Edit = ({ navigation, route }) => {
    const [name, setName] = useState(route.params.name);
    const [img, setImg] = useState(route.params.img);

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

            <View style={styles.buttonRow}>
                <View style={styles.buttonBox}>
                    <Button
                        title="Save"
                        onPress={() => {
                            let indexnum = 1;
                            if (route.params.type === 'GPUS') {
                                indexnum = 0;
                            }
                            datasource[indexnum].data[route.params.index].name = name;
                            datasource[indexnum].data[route.params.index].img = img;
                            navigation.navigate('Home');
                        }}
                    />
                </View>

                <View style={styles.buttonBox}>
                    <Button
                        title="Delete"
                        onPress={() => {
                            let indexnum = 1;
                            if (route.params.type === 'GPUS') {
                                indexnum = 0;
                            }
                            Alert.alert('Confirm Delete', 'Are you sure?', [
                                {
                                    text: 'Yes',
                                    onPress: () => {
                                        datasource[indexnum].data.splice(route.params.index, 1);
                                        navigation.navigate('Home');
                                    },
                                },
                                { text: 'No' },
                            ]);
                        }}
                    />
                </View>
            </View>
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
    buttonRow: {
        flexDirection: 'row',
        marginTop: 15,
    },
    buttonBox: {
        flex: 1,
        marginHorizontal: 5,
    },
});

export default Edit;