import { XMLParser } from 'fast-xml-parser';

export class ParseData {
    static parseContentType(xml) {
        const parser = new XMLParser({
            ignoreAttributes: false,
            attributeNamePrefix: '',
        });

        const jsonObj = parser.parse(xml);
        const flows = jsonObj.rootFlow.flow;

        const flowArray = [];
        const ctArray = [];

        // Normalize flows to always be an array
        const flowsList = Array.isArray(flows) ? flows : [flows];

        flowsList.forEach((flow) => {
            // Add to flowArray
            flowArray.push({
                code: flow.code || '',
                label: flow.label || '',
            });

            // Normalize contentType(s) to array
            const contentTypes = Array.isArray(flow.contentType)
                ? flow.contentType
                : flow.contentType
                    ? [flow.contentType]
                    : [];

            contentTypes.forEach((ct) => {
                ctArray.push({
                    flowCode: flow.code || '',
                    contentTypeCode: ct.code || '',
                });
            });
        });

        console.log('Flow Array:', flowArray);
        console.log('Content Type Array:', ctArray);

        return { flowArray, ctArray };
    }
    static parseFieldInfo(jsonData) {
        const contentTypeCode = jsonData.contentType.code;

        const txtfields = jsonData.contentType.fields
            .filter((field) => field.type === 'text')
            .map(({ code, label, type }) => ({
                contentTypeCode,
                code,
                label,
                type,
            }));

        return txtfields;
    }



    static extractFlowAndContentTypeCodes(xmlString) {
        const parser = new XMLParser({
            ignoreAttributes: false,
            attributeNamePrefix: '',
            ignoreNameSpace: true // <-- this is the fix
        });

        const jsonObj = parser.parse(xmlString);

        const rootFlow = jsonObj['rootFlow'];
        let flows = rootFlow?.flow;

        if (!flows) return [];

        flows = Array.isArray(flows) ? flows : [flows];

        const result = [];

        for (const flow of flows) {
            const flowCode = flow?.code;
            let contentTypes = flow?.contentType;

            if (!contentTypes) continue;

            contentTypes = Array.isArray(contentTypes) ? contentTypes : [contentTypes];

            for (const ct of contentTypes) {
                result.push({
                    flowCode,
                    contentTypeCode: ct?.code || null,
                });
            }
        }

        return result;
    }

    static extractCodeFromXml(xmlString) {
        const parser = new XMLParser({
            ignoreAttributes: false,
            attributeNamePrefix: '',
        });

        const jsonObj = parser.parse(xmlString);

        const rootFlow = jsonObj['rootFlow'];
        const flow = rootFlow?.flow;

        const contentType = flow?.contentType;
        const contentTypeCode = contentType?.code;

        console.log('ContentType code:', contentTypeCode);
        return contentTypeCode;
    }

}
