import React, { useState } from 'react';
import { StyleSheet, SafeAreaView, View, Image, Dimensions } from 'react-native';
import { Layout, TopNavigationAction } from '@ui-kitten/components';
import Icon from 'react-native-vector-icons/MaterialIcons';
import logo from "../assets/logo_arcade_ged.png";
import { useRoute } from '@react-navigation/native';
import ReactNativeBlobUtil from 'react-native-blob-util';
import Pdf from 'react-native-pdf';

const ConsultFileScreen = ({ navigation }) => {
  const route = useRoute();
  const { url, name } = route.params;
  const [pdfSource, setPdfSource] = React.useState(null);
  const [imageUri, setImageUri] = React.useState(null);
  const [downloadedFileUri, setDownloadedFileUri] = React.useState(null);

  console.log("pef sourcr ", pdfSource)

  React.useEffect(() => {
    const fetchAndSetFile = async () => {
      console.log("url ", url)
      const result = await downloadFile(url);

      console.log("result ", result)
      if (result.success) {
        setDownloadedFileUri(result.uri);

        if (result.type.startsWith('application/pdf')) {
          setPdfSource({ uri: result.uri });
          setImageUri(null);
        } else if (result.type.startsWith('image/')) {
          setImageUri(result.uri);
          setPdfSource(null);
        } else {
          Alert.alert('File downloaded', `Saved as ${result.name}`);
        }
      } else {
        Alert.alert('Download failed', result.error.message || 'Unknown error');
      }
    };

    if (url) {
      fetchAndSetFile();
    }
  }, [url])

  const handleRefresh = () => {
    console.log('Refreshing files...');
    // Implement refresh logic
  };



  const getFileNameFromUrl = (url) => {
    const decoded = decodeURIComponent(url);
    const match = decoded.match(/\/([^\/?#]+)(?:[?#]|$)/i);
    return match ? match[1] : `file_${Date.now()}`;
  };

  const getMimeTypeFromExtension = (ext) => {
    switch (ext.toLowerCase()) {
      case 'pdf':
        return 'application/pdf';
      case 'png':
        return 'image/png';
      case 'jpg':
      case 'jpeg':
        return 'image/jpeg';
      default:
        return 'application/octet-stream';
    }
  };

  const downloadFile = async (fileUrl) => {
    const fileName = getFileNameFromUrl(fileUrl);
    console.log("filename", fileName)
    const fileExt = fileName.split('.').pop() || '';
    console.log("fileEx", fileExt)
    const mimeType = getMimeTypeFromExtension(fileExt);
    console.log("mime ", mimeType)
    const path = `${ReactNativeBlobUtil.fs.dirs.DocumentDir}/${fileName}`;
    console.log("path ", path)
    try {
      const res = await ReactNativeBlobUtil.config({
        path: path,
        fileCache: true,
      }).fetch('GET', fileUrl);

      console.log(`Saved to app storage: ${path}`);
      return { success: true, uri: 'file://' + res.path(), type: mimeType, name: fileName };
    } catch (error) {
      console.error(error);
      return { success: false, error };
    }
  };

  const handleDelete = async () => {
    if (!downloadedFileUri) return;

    const result = await deleteFile(downloadedFileUri);

    if (result.success) {
      setPdfSource(null);
      setImageUri(null);
      setDownloadedFileUri(null);
      navigation.replace('Result')
    } else {
      Alert.alert('Delete failed', result.message || result.error?.message || 'Unknown error');
    }
  };

  const deleteFile = async (uri) => {
    try {
      const filePath = uri.replace('file://', '');
      const exists = await ReactNativeBlobUtil.fs.exists(filePath);

      if (exists) {
        await ReactNativeBlobUtil.fs.unlink(filePath);
        console.log(`Deleted file: ${filePath}`);
        return { success: true };
      } else {
        console.warn('File does not exist');
        return { success: false, message: 'File not found' };
      }
    } catch (err) {
      console.error('Delete failed', err);
      return { success: false, error: err };
    }
  };

  const BackIcon = (props) => <Icon {...props} name='arrow-back-outline' />;
  const DocIcon = (props) => <Icon {...props} name='file-text-outline' />;
  const MailIcon = (props) => <Icon {...props} name='email-outline' />;

  const BackAction = () => <TopNavigationAction icon={BackIcon} onPress={() => handleDelete()} />;
  const DocAction = () => <TopNavigationAction icon={DocIcon} onPress={() => handleEditFile()} />;
  const MailAction = () => <TopNavigationAction icon={MailIcon} />;

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header
        title="ArcadeGED"
        onRefresh={handleRefresh}
        showBack={false}
      />

      <View style={{ flexDirection: 'row', justifyContent: 'flex-end', paddingHorizontal: 2 }}>
        <View style={styles.iconRow}>
          {BackAction()}
          {DocAction()}
          {MailAction()}
        </View>
      </View>


        {/* Content Box */}
        <Layout style={styles.contentBox} level='2'>
          <Text category='h5' style={styles.heading}>Heading</Text>
          <Text style={styles.paragraph}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </Text>
        </Layout>



    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  logo: {
    width: 80,
    height: 80,
  },
  iconRow: {
    flexDirection: 'row',
    marginBottom: 20,
    gap: 8,
  },
  contentBox: {
    justifyContent: 'center',
    margin: 16,
    borderWidth: 2,
    borderColor: '#000',
    borderRadius: 8,
    height: '70%',
  },
  heading: {
    fontWeight: 'bold',
    marginBottom: 8,
  },
  paragraph: {
    fontSize: 14,
  },
  pdf: {
    flex: 1,
    width:'100%',
    height:'100%',
  },
  fullImage: {
    flex: 1,
    width: '100%',
    height: '50%',
  },
});

export default ConsultFileScreen;
