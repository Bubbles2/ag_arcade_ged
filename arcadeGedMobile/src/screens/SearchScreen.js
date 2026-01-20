import React, { useState } from 'react';
import {
    StyleSheet,
    SafeAreaView,
    View,
    TextInput,
    KeyboardAvoidingView,
    Platform,
    Keyboard,
} from 'react-native';
import { Button, Layout } from '@ui-kitten/components';

import Header from '../components/Header';
import { SearchServices } from '../services/SearchServices';
import SearchResultDetails from './SearchResultDetails';

const SearchScreen = ({ navigation }) => {
    const [searchQuery, setSearchQuery] = useState('');
    const [documents, setDocuments] = useState([]);
    const [loading, setLoading] = useState(false);

    const buildSearchString = (fields, phrase) =>
        fields.map(field => `${field.code}="+${phrase}+"`).join(' OR ');

    const handleViewDetails = (ref) => {
        const doc = documents.find(d => d.refAirs === ref);
        if (doc) {
            navigation.navigate('DocumentDetails', { document: doc });
        } else {
            console.warn('Document not found');
        }
    };

    const handleSearch = async () => {
        const query = searchQuery.trim();
        if (!query) return;

        Keyboard.dismiss();
        setLoading(true);

        try {
            const base64 = await SearchServices.fetchConfigFile();
            const xmlString = decodeURIComponent(escape(atob(base64)));
            const contentTypes = await SearchServices.fetchContentTypeInfo(xmlString);
            const allDocuments = [];
            for (const contentType of contentTypes) {
                const searchStr = buildSearchString(contentType.fields, query);
                try {
                    console.log('Search string: - code  ', searchStr + ' - code ' + contentType.code);
                    const data = await SearchServices.extendedSearch(searchStr, contentType.code);
                    const docs = data?.WSExtendSearchResult?.documents || [];
                    allDocuments.push(...docs);
                } catch (error) {
                    console.error('Search error:', error);
                }
            }
            setDocuments(allDocuments);
            console.log('All documents:', JSON.stringify(allDocuments, null, 2));
        } catch (error) {
            console.error('Search error:', error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            <KeyboardAvoidingView
                style={{ flex: 1 }}
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            >
                <Layout style={{ flex: 1 }}>
                    <Header title="ArcadeGED" onRefresh={() => { }} showBack={false} />

                    {/* 🔍 Search Bar */}
                    <View style={styles.searchContainer}>
                        <TextInput
                            style={styles.searchInput}
                            value={searchQuery}
                            onChangeText={setSearchQuery}
                            placeholder="Rechercher..."
                            returnKeyType="search"
                            onSubmitEditing={handleSearch}
                            autoCorrect={false}
                            autoCapitalize="none"
                        />
                        <Button size="tiny" onPress={handleSearch} style={styles.searchButton}>
                            Chercher
                        </Button>
                    </View>

                    {/* 📄 Search Results */}
                    <View style={{ flex: 1 }}>
                        <SearchResultDetails
                            documents={documents}
                            searchRequest={`%${searchQuery}%`}
                            onViewDetails={handleViewDetails}
                            loading={loading}
                        />
                    </View>
                </Layout>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: '#FFFFFF',
    },
    searchContainer: {
        flexDirection: 'row',
        padding: 12,
        alignItems: 'center',
        backgroundColor: '#F5F5F5',
    },
    searchInput: {
        flex: 1,
        backgroundColor: '#fff',
        borderRadius: 4,
        paddingHorizontal: 10,
        height: 40,
        borderWidth: 1,
        borderColor: '#ddd',
        marginRight: 8,
    },
    searchButton: {
        height: 40,
    },
});

export default SearchScreen;
