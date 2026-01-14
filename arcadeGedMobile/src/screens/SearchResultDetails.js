import React from 'react';
import { View, StyleSheet, FlatList } from 'react-native';
import { Card, Text, Button, Layout, Spinner } from '@ui-kitten/components';

const matchSearch = (value, search) => {
    const escaped = search.replace(/[-/\\^$*+?.()|[\]{}]/g, '\\$&');
    const regexStr = escaped
        .replace(/^%/, '.*')
        .replace(/%$/, '.*');
    const regex = new RegExp(`^${regexStr}$`, 'i');
    return regex.test(value);
};

const SearchResultDetails = ({ documents, searchRequest, onViewDetails, loading }) => {
    const renderItem = ({ item }) => {
        const matchingFields = item.fields.filter((field) =>
            matchSearch(field.value, searchRequest)
        );

        return (
            <Card style={styles.card}>
                <Text category="s1">Type de contenu: {item.contentType}</Text>
                <Text category="s1">refAirs: {item.refAirs}</Text>

                {item.attachments?.length > 0 && (
                    <Text>📎 Attachments available</Text>
                )}

                {matchingFields.length > 0 && (
                    <View style={styles.fieldContainer}>
                        <Text category="label">Champs correspondants:</Text>
                        {matchingFields.map((fieldObj, index) => (
                            <Text
                                key={`${fieldObj.label}-${fieldObj.value}-${index}`}
                                style={styles.fieldText}
                            >
                                {fieldObj.label} = {fieldObj.value}
                            </Text>
                        ))}
                    </View>
                )}

                <Button
                    size="small"
                    onPress={() => onViewDetails(item.refAirs)}
                    style={styles.button}
                >
                    Consulter le détail
                </Button>
            </Card>
        );
    };

    const renderEmptyState = () => (
        <View style={styles.emptyContainer}>
            <Text appearance="hint" category="s1">
                🔍 Aucun résultat trouvé.
            </Text>
        </View>
    );

    return (
        <Layout style={styles.container}>
            {loading ? (
                <View style={styles.spinnerContainer}>
                    <Spinner size="large" />
                </View>
            ) : documents.length === 0 ? (
                renderEmptyState()
            ) : (
                <FlatList
                    data={documents}
                    renderItem={renderItem}
                    keyExtractor={(item, index) => `${item.refAirs}-${index}`}
                    keyboardShouldPersistTaps="handled"
                />
            )}
        </Layout>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 16,
    },
    spinnerContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    emptyContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    card: {
        marginVertical: 8,
    },
    fieldContainer: {
        marginTop: 8,
        marginBottom: 12,
    },
    fieldText: {
        fontSize: 14,
        marginVertical: 2,
    },
    button: {
        marginTop: 8,
    },
});

export default SearchResultDetails;


