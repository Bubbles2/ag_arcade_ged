import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { ListItem, Text } from '@ui-kitten/components';
import Icon from 'react-native-vector-icons/MaterialIcons';

const FileListItem = ({ item, onView, onEdit, onEmail }) => {
  const { name } = item;

  const renderActions = () => (
      <View style={styles.actionsContainer}>
        <TouchableOpacity onPress={() => onView(item)} style={styles.actionButton}>
          <Icon style={styles.actionIcon} fill='#3366FF' name='eye-outline' />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => onEdit(item)} style={styles.actionButton}>
          <Icon style={styles.actionIcon} fill='#3366FF' name='file-text-outline' />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => onEmail(item)} style={styles.actionButton}>
          <Icon style={styles.actionIcon} fill='#3366FF' name='email-outline' />
        </TouchableOpacity>
      </View>
  );

  const dynamicBackground = item.id % 2 === 0 ? '#F8F8F8' : '#FFFFFF';

  return (
      <ListItem
          title={props => <Text {...props}>{name}</Text>}
          accessoryRight={renderActions}
          style={[styles.listItem, { backgroundColor: dynamicBackground }]} // 👈 Apply dynamically here
      />
  );
};

const styles = StyleSheet.create({
  listItem: {
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  actionsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  actionButton: {
    padding: 4,
  },
  actionIcon: {
    width: 24,
    height: 24,
    marginHorizontal: 8,
  },
});

export default FileListItem;
