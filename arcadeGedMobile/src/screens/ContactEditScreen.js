import React, { useState, useEffect } from 'react';
import { StyleSheet, View, Alert } from 'react-native';
import { Layout, Input, Button, Text, Icon } from '@ui-kitten/components';
import { useDispatch } from 'react-redux';
import { addContact, editContact, deleteContact } from '../store/contactSlice';

const ContactEditScreen = ({ route, navigation }) => {
    const { contact } = route.params || {};
    const isEditing = !!contact;

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');

    const dispatch = useDispatch();

    useEffect(() => {
        if (isEditing) {
            setName(contact.name);
            setEmail(contact.email);
            setPhone(contact.phone);
        }
    }, [contact, isEditing]);

    const handleSave = () => {
        if (!name.trim()) {
            Alert.alert('Error', 'Name is required');
            return;
        }

        const payload = {
            id: isEditing ? contact.id : Date.now().toString(),
            name,
            email,
            phone,
        };

        if (isEditing) {
            dispatch(editContact(payload));
        } else {
            dispatch(addContact(payload));
        }

        navigation.goBack();
    };

    const handleDelete = () => {
        Alert.alert(
            "Delete Contact",
            "Are you sure you want to delete this contact?",
            [
                { text: "Cancel", style: "cancel" },
                {
                    text: "Delete", style: "destructive", onPress: () => {
                        dispatch(deleteContact(contact.id));
                        navigation.goBack();
                    }
                }
            ]
        );
    }

    return (
        <Layout style={styles.container}>
            <View style={styles.header}>
                <Button
                    appearance='ghost'
                    status='basic'
                    accessoryLeft={(props) => <Icon {...props} name='arrow-back' />}
                    onPress={() => navigation.goBack()}
                />
                <Text category='h5' style={styles.title}>{isEditing ? 'Edit Contact' : 'New Contact'}</Text>
                <View style={{ width: 48 }} />
                {/* Spacer to balance header */}
            </View>

            <View style={styles.form}>
                <Input
                    label='Name'
                    placeholder='John Doe'
                    value={name}
                    onChangeText={setName}
                    style={styles.input}
                />
                <Input
                    label='Email'
                    placeholder='john@example.com'
                    value={email}
                    onChangeText={setEmail}
                    style={styles.input}
                    keyboardType='email-address'
                    autoCapitalize='none'
                />
                <Input
                    label='Phone'
                    placeholder='+1234567890'
                    value={phone}
                    onChangeText={setPhone}
                    style={styles.input}
                    keyboardType='phone-pad'
                />

                <Button onPress={handleSave} style={styles.button}>
                    Save Contact
                </Button>

                {isEditing && (
                    <Button onPress={handleDelete} style={styles.deleteButton} status='danger' appearance='outline'>
                        Delete Contact
                    </Button>
                )}
            </View>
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
        fontWeight: 'bold',
    },
    form: {
        padding: 24,
    },
    input: {
        marginBottom: 16,
    },
    button: {
        marginTop: 16,
    },
    deleteButton: {
        marginTop: 16,
    }
});

export default ContactEditScreen;
