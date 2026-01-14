import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Input,  Button } from '@ui-kitten/components';
import Icon from 'react-native-vector-icons/MaterialIcons';

const SearchIcon = (props) => (
  <Icon {...props} name='search-outline' />
);

const SearchBar = ({ value, onChangeText, onSubmit }) => {
  return (
    <View style={styles.container}>
      <Input
        placeholder="Find files"
        value={value}
        onChangeText={onChangeText}
        style={styles.input}
        accessoryRight={SearchIcon}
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
    flexDirection: 'row',
    paddingHorizontal: 8,
    paddingVertical: 10,
    backgroundColor: '#FFFFFF',
  },
  input: {
    flex: 1,
    marginRight: 8,
    borderRadius: 4,
  },
  button: {
    borderRadius: 4,
    backgroundColor: '#8BC34A',
    borderColor: '#8BC34A',
    color: '#FFFFFF'
  },
});

export default SearchBar;