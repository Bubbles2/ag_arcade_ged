import React, { useState } from 'react';
import {StyleSheet, SafeAreaView, NativeModules} from 'react-native';
import { Layout } from '@ui-kitten/components';
import Header from '../components/Header';
import SearchBar from '../components/SearchBar';
import FileList from '../components/FileList';
import RNFS from 'react-native-fs';



const ResultsScreen = ({navigation}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [files] = useState([
    { id: 1, name: 'File 1', url:"https://pousses.fr/sites/default/files/2019-08/pdf_test_1.pdf" },
    { id: 2, name: 'pngTest.png', url:"https://upload.wikimedia.org/wikipedia/commons/4/47/PNG_transparency_demonstration_1.png" },
    { id: 3, name: 'File 3.pdf', url:"https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf" },
    { id: 4, name: 'File 4.pdf', url:"https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf" },
  ]);

  const { SaveFileModule } = NativeModules;

  const triggerSaveDialog = async ( fileName, mimeType) => {
    try {
      const uri = await SaveFileModule.openSaveDialog(fileName ,  mimeType );
      console.log('User selected URI:', uri);
      return uri;
    } catch (error) {
      console.error('Save dialog error:', error);
    }
  };


  const handleSearch = () => {
    console.log('Searching for:', searchQuery);
    // Implement search logic
  };

  const handleViewFile = (file) => {
    console.log('View file:', file);
    // Implement view file logic
    navigation.navigate("Consult",file)
  };

  
  const handleEditFile = async(file) => {
    console.log('Edit file:', file);
    const fileName = getFileNameFromUrl(file.url);
    console.log("filename", fileName)
    const fileExt = fileName.split('.').pop() || '';
    console.log("fileEx", fileExt)
    const mimeType = getMimeTypeFromExtension(fileExt);
    console.log("mime ", mimeType)
    const downloadDest = `${RNFS.DocumentDirectoryPath}/example.pdf`;
    const url = file.url;

    triggerSaveDialog(fileName, mimeType )
        .then(async (uri) =>  {
          console.log('Value returned  dfx =====:', uri);
          try {
            const tempPath = `${RNFS.TemporaryDirectoryPath}/tempfile.pdf`;

            await RNFS.downloadFile({ fromUrl: url, toFile: tempPath }).promise;
            await SaveFileModule.saveToUri(tempPath, uri);

            console.log('✅ File saved to selected location!');
          } catch (err) {
            console.error('❌ Error saving file to URI:', err);
          }
        })
        .catch((err) => {
          console.error('Error in triggerSaveDialog:', err);
        });
  };

  

  const handleEmailFile = (file) => {
    console.log('Email file:', file);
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


  const downloadAndSaveToUri = async (url, contentUri) => {
    try {
      const tempPath = `${RNFS.TemporaryDirectoryPath}/tempfile.pdf`;

      await RNFS.downloadFile({ fromUrl: url, toFile: tempPath }).promise;
      await SaveFileModule.saveToUri(tempPath, contentUri);

      console.log('✅ File saved to selected location!');
    } catch (err) {
      console.error('❌ Error saving file to URI:', err);
    }
  };


  const handleRefresh = () => {
    console.log('Refreshing files...');
    // Implement refresh logic
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header
        title="ArcadeGED"
        onRefresh={handleRefresh}
        showBack={false}
      />
      <Layout style={styles.container}>
        <SearchBar
          value={searchQuery}
          onChangeText={setSearchQuery}
          onSubmit={handleSearch}
        />
        <FileList
          files={files}
          onViewFile={handleViewFile}
          onEditFile={handleEditFile}
          onEmailFile={handleEmailFile}
        />
      </Layout>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
});

export default ResultsScreen;
