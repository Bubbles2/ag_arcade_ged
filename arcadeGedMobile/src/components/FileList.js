import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Card, Layout, Text, Divider } from '@ui-kitten/components';
import FileListItem from './FileListItem';

const FileList = ({ files, onViewFile, onEditFile, onEmailFile }) => {
  return (
      <Card style={styles.card}>
        {/* Replace Layout with View here to avoid UI Kitten style conflicts */}
        <View style={styles.headerRow}>
          <Text style={styles.fileHeader}>file</Text>
          <Text style={styles.actionsHeader}>actions</Text>
        </View>
        <Divider />
        {files.map((file) => (
            <FileListItem
                key={file.id}
                item={file}
                onView={onViewFile}
                onEdit={onEditFile}
                onEmail={onEmailFile}
            />
        ))}
      </Card>
  );
};

const styles = StyleSheet.create({
  card: {
    flex: 1,
    margin: 8,
    borderRadius: 5,
  },
  headerRow: {
    flexDirection: 'row',
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: '#9CCC65', // This caused issues in Layout
  },
  fileHeader: {
    flex: 1,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  actionsHeader: {
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
    width: 120,
  },
});

export default FileList;
