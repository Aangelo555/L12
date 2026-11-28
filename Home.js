import React from 'react';
import { StyleSheet, Text, View, SectionList, TouchableOpacity, Image, Button } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { datasource } from './Data.js';

const Home = ({ navigation }) => {
    const renderItem = ({ item, index, section }) => {
        return (
            <TouchableOpacity
                style={styles.row}
                onPress={() => {
                    navigation.navigate('Edit', {
                        index: index,
                        type: section.title,
                        name: item.name,
                        img: item.img,
                    });
                }}
            >
                <Text style={styles.itemText}>{item.name}</Text>
                <Image source={{ uri: item.img }} style={styles.image} resizeMode="contain" />
            </TouchableOpacity>
        );
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>PC Gaming Parts!</Text>
            <Button
                title="Add Part"
                onPress={() => {
                    navigation.navigate('Add');
                }}
            />
            <SectionList
                sections={datasource}
                keyExtractor={(item, index) => item.name + index}
                renderItem={renderItem}
                renderSectionHeader={({ section: { title, bgcolor, icon } }) => (
                    <View style={[styles.header, { backgroundColor: bgcolor }]}>
                        <Ionicons name={icon} size={18} color="black" />
                        <Text style={styles.headerText}>{title}</Text>
                    </View>
                )}
            />
            <StatusBar style="auto" />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'white',
        marginTop: 40,
        padding: 10,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 10,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 8,
        borderWidth: 1,
        borderColor: 'gray',
    },
    headerText: {
        fontSize: 16,
        fontWeight: 'bold',
        marginLeft: 6,
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 12,
        borderBottomWidth: 1,
        borderColor: 'black',
    },
    itemText: {
        fontSize: 16,
    },
    image: {
        width: 170,
        height: 150,
    },
});

export default Home;