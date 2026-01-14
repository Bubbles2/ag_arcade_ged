import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Layout, Button, Text } from '@ui-kitten/components';

const DashboardScreen = ({ navigation }) => {
    return (
        <Layout style={styles.container}>
            <Text category='h1' style={styles.title}>Dashboard</Text>
            <View style={styles.buttonContainer}>
                <Button
                    style={styles.button}
                    onPress={() => navigation.navigate('search')}
                >
                    Search GD
                </Button>
                <Button
                    style={styles.button}
                    status='info'
                    onPress={() => navigation.navigate('contactsList')}
                >
                    Contacts
                </Button>
            </View>
        </Layout>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 24,
    },
    title: {
        marginBottom: 48,
    },
    buttonContainer: {
        width: '100%',
    },
    button: {
        marginVertical: 12,
    },
});

export default DashboardScreen;
