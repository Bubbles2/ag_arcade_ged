import React from 'react';
import { View, StyleSheet } from 'react-native';
import { WebView } from 'react-native-webview';

const fileUrl = 'https://file-examples.com/wp-content/uploads/2017/02/file_example_XLS_10.xls'; // or your own XLS file URL
const officeViewerUrl = `https://view.officeapps.live.com/op/view.aspx?src=${encodeURIComponent(fileUrl)}`;


const DocumentViewer = () => {
  return (
    <View style={styles.container}>
        <View>
            <Text>
                Display Document
            </Text>
        </View>
      <WebView
        source={{ uri: officeViewerUrl }}
        style={{ flex: 1 }}
        startInLoadingState
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default DocumentViewer;
