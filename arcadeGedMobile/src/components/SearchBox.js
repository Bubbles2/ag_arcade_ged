import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Input, Icon, Button } from '@ui-kitten/components';

const SearchIcon = (props) => (
    <Icon {...props} name='search-outline' />
);

const SearchBox = ({ value, onChangeText, onSubmit }) => {
    return (
        <View style={styles.container}>
            <Input
                placeholder="Find files"
                value={value}
                onChangeText={onChangeText}
                accessoryRight={SearchIcon}
                style={styles.input}
                textStyle={styles.inputText} // 👈 larger text size
            />
            <Button
                style={styles.button}
                appearance="outline"
                status="primary"
                onPress={onSubmit}
            >
                Search
            </Button>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        paddingHorizontal: 16,
        paddingTop: 180,
    },
    input: {
        width: '80%',
        height: 56,
        borderRadius: 4,
        marginBottom: 40,
    },
    inputText: {
        fontSize: 18,
    },
    button: {
        width: '50%',
        borderRadius: 4,
        backgroundColor: '#8BC34A',
        borderColor: '#8BC34A',
    },
});

export default SearchBox;



