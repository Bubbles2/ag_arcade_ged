import React from 'react';
import { StyleSheet, View, FlatList, TouchableOpacity } from 'react-native';
import { Layout, Text, Button, Icon, ListItem, Divider } from '@ui-kitten/components';
import { useSelector } from 'react-redux';

const ContactsListScreen = ({ navigation }) => {
    const contacts = useSelector(state => state.contacts.list);

    const renderItem = ({ item }) => (
        <ListItem
            title={item.name}
            description={item.email}
            accessoryRight={() => <Icon name='arrow-ios-forward-outline' width={24} height={24} fill='#8F9BB3' />}
            onPress={() => navigation.navigate('contactEdit', { contact: item })}
        />
    );

    return (
        <Layout style={styles.container}>
            <View style={styles.header}>
                <Button
                    appearance='ghost'
                    status='basic'
                    accessoryLeft={(props) => <Icon {...props} name='arrow-back' />}
                    onPress={() => navigation.goBack()}
                />
                <Text category='h5' style={styles.title}>Contacts</Text>
                <Button
                    appearance='ghost'
                    status='primary'
                    accessoryLeft={(props) => <Icon {...props} name='plus-outline' />}
                    onPress={() => navigation.navigate('contactEdit')}
                />
            </View>
            <FlatList
                data={contacts}
                renderItem={renderItem}
                keyExtractor={item => item.id}
                ItemSeparatorComponent={Divider}
                contentContainerStyle={contacts.length === 0 ? styles.emptyList : null}
                ListEmptyComponent={
                    <View style={styles.emptyContainer}>
                        <Text category='s1' style={styles.emptyText}>No contacts yet</Text>
                        <Button
                            size='small'
                            onPress={() => navigation.navigate('contactEdit')}
                        >
                            Add Contact
                        </Button>
                    </View>
                }
            />
        </Layout>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 8,
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#E4E9F2',
    },
    title: {
        flex: 1,
        textAlign: 'center',
    },
    emptyList: {
        flex: 1,
        justifyContent: 'center',
    },
    emptyContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        padding: 24,
    },
    emptyText: {
        marginBottom: 16,
        color: '#8F9BB3',
    }
});

export default ContactsListScreen;
