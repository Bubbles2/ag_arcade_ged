// services/SearchServices.js
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { ParseData } from './parseData';

export class SearchServices {
    static baseUrl = null;
    static authHeader = null;

    // ✅ Initialize service (load baseUrl & auth from storage once)
    static async init() {
        if (!this.baseUrl) {
            this.baseUrl = await AsyncStorage.getItem('baseUrl');
        }
        if (!this.authHeader) {
            const auth = await AsyncStorage.getItem('auth');
            this.authHeader = auth ? { Authorization: auth } : {};
        }
    }

    // ✅ Build full URL
    static buildUrl(path) {
        if (!this.baseUrl) throw new Error('Base URL not set. Call init() first.');
        return `${this.baseUrl}${path}`;
    }

    // ✅ Unified request method
    static async apiRequest(path) {
        await this.init();

        try {
            const response = await axios.get(path.startsWith('http') ? path : this.buildUrl(path), {
                headers: {
                    ...this.authHeader,
                },
            });
            return response.data;
        } catch (err) {
            console.error(`❌ API request failed: ${path}`, err.message);
            throw new Error(`Access error. Try again later. Details: ${err.message}`);
        }
    }

    // ✅ Fetch XML config file
    static async fetchConfigFile() {
        return await this.apiRequest('/admin/xmlConfigFile?fileName=contenttype.xml');
    }

    // ✅ Health check
    static async fetchAppStatus() {
        return await this.apiRequest('/health/status');
    }







    // ✅ Fetch content type info
    static async fetchContentTypeInfo(xmlString) {
        const ctCodes = ParseData.extractFlowAndContentTypeCodes(xmlString);
        const contentTypesList = [];

        for (const { flowCode, contentTypeCode } of ctCodes) {
            const path = `/dossierContext/contentType/${contentTypeCode}/CONFIG?choices=false`;

            try {
                const config = await this.apiRequest(path);
                const contentType = config?.contentType;

                if (contentType) {
                    const filteredFields = (contentType.fields || []).filter(
                        field => field.type === 'text'
                    );

                    contentTypesList.push({
                        ...contentType,
                        fields: filteredFields,
                        flowCode,
                    });
                }
            } catch (err) {
                console.error(`⚠️ Failed to fetch content type ${contentTypeCode}: ${err.message}`);
            }
        }

        console.log('✅ Filtered content types:', JSON.stringify(contentTypesList, null, 2));
        return contentTypesList;
    }

    // ✅ Extended search
    static async extendedSearch(searchPath, contentTypeCode) {
        const encoded = encodeURIComponent(searchPath);
        return await this.apiRequest(
            `/extendSearch/search4FieldsAndAttachments?airsRequest=${encoded}&ctyCodes=${contentTypeCode}`
        );
    }

    // ✅ Get document by ID
    static async getDocById(refAirs) {
        const res = await this.apiRequest(`/document/${refAirs}`);
        return res?.data?.WSDocumentType?.fields || [];
    }

    // ✅ Get attachments by document ID
    static async getAttachByDocId(refAirs) {
        const res = await this.apiRequest(`/attachment/${refAirs}`);
        return res?.data?.ArrayList || [];
    }

    // Fetch content type info by code
    static fetchStatus() {
        const path = `/health/status`;
        return this.proxyPost('/fetchStatus', path);

    }
}
