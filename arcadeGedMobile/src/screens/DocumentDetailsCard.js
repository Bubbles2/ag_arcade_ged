import React from 'react';
import { View, StyleSheet, ScrollView, Text } from 'react-native';
import Header from '../components/Header'; // keep for now

const DocumentInfoCard = ({ document }) => (
    <View style={styles.infoCard}>
        <Text style={[styles.cardTitle, styles.heading]}>📄 Document Info</Text>
        <View style={styles.row}>
            <Text style={styles.label}>RefAirs:</Text>
            <Text style={styles.value}>{document.refAirs}</Text>
        </View>
        <View style={styles.row}>
            <Text style={styles.label}>Content Type:</Text>
            <Text style={styles.value}>{document.contentType}</Text>
        </View>
    </View>
);

const FieldsCard = ({ fields }) => {
    const filteredFields = fields.filter(
        (field) => field.value !== null && field.value !== undefined && field.value !== ''
    );

    if (filteredFields.length === 0) return null;

    return (
        <View style={styles.sectionCard}>
            <Text style={[styles.cardTitle, styles.heading]}>📝 Champs</Text>
            {filteredFields.map((field, index) => (
                <View key={`${field.code}-${index}`} style={styles.row}>
                    <Text style={styles.label}>{field.label}:</Text>
                    <Text style={styles.value}>{field.value}</Text>
                </View>
            ))}
        </View>
    );
};

const AttachmentsCard = ({ attachments }) => {
    if (!attachments || attachments.length === 0) return null;

    return (
        <View style={styles.sectionCard}>
            <Text style={[styles.cardTitle, styles.heading]}>📎 Pièces jointes</Text>
            {attachments.map((att, index) => (
                <View key={`${att.id}-${index}`} style={styles.row}>
                    <Text style={styles.label}>{att.label}:</Text>
                    <Text style={styles.value}>{att.fileName}</Text>
                </View>
            ))}
        </View>
    );
};

const DocumentDetailsCard = ({ route }) => {
    const { document } = route.params || {};
    if (!document) return null;

    return (
        <View style={styles.container}>
            <Header title="ArcadeGED" showBack={true} />
            <View style={styles.fixedInfoWrapper}>
                <DocumentInfoCard document={document} />
            </View>
            <ScrollView contentContainerStyle={styles.scrollContent}>
                <View style={{ height: 8 }} />
                <FieldsCard fields={document.fields} />
                <AttachmentsCard attachments={document.attachments} />
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#F7F9FC', paddingHorizontal: 16 },
    fixedInfoWrapper: { zIndex: 10, elevation: 4, backgroundColor: '#F7F9FC', paddingTop: 8 },
    scrollContent: { paddingBottom: 24, paddingTop: 8 },
    infoCard: { borderRadius: 12, padding: 16, marginBottom: 8, backgroundColor: '#fff' },
    sectionCard: { borderRadius: 12, padding: 16, marginTop: 16, backgroundColor: '#fff' },
    cardTitle: { marginBottom: 12, fontWeight: '700' },
    heading: { fontSize: 18 },
    row: { flexDirection: 'row', flexWrap: 'wrap', marginBottom: 8 },
    label: { fontWeight: '600', color: '#333', marginRight: 6 },
    value: { color: '#555' },
});

export default DocumentDetailsCard;



