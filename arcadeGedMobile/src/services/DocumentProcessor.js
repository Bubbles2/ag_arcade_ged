export class DocumentProcessor {
    constructor(documents) {
        try {
            // If documents is a JSON string, parse it
               this.documents = documents;
        } catch (error) {
            console.error("Failed to parse documents:", error);
            this.documents = [];
        }
        console.log("documents:", this.documents);
    }

    processDocuments(searchQry) {
        const searchFields = this.extractFieldNames(searchQry);
        const results = [];

        this.documents.forEach((doc, index) => {
            console.log(`\n--- Document ${index + 1} ---`);
            console.log(`refAirs: ${doc.refAirs}`);
            console.log(`contentType: ${doc.contentType}`);

            const matchingFields = doc.fields
                .filter(field => searchFields.includes(field.code))
                .map(field => {
                    console.log(`  code: ${field.code}`);
                    console.log(`  label: ${field.label}`);
                    console.log(`  value: ${field.value}`);
                    return {
                        code: field.code,
                        label: field.label,
                        value: field.value
                    };
                });

            console.log("Matching Fields:");
            matchingFields.forEach(field => {
                // already logged above
            });

            console.log("Attachments:");
            const attachments = doc.attachments.map(att => {
                console.log(`  id: ${att.id}`);
                console.log(`  fileName: ${att.fileName}`);
                return {
                    id: att.id,
                    fileName: att.fileName
                };
            });

            const resultDoc = {
                refAirs: doc.refAirs,
                contentType: doc.contentType,
                matchingFields,
                attachments
            };

            results.push(resultDoc);
        });

        // Optional: log the JSON result
        console.log("\nFinal JSON Object:");
        console.log(JSON.stringify(results, null, 2));

        // Return or store JSON object as needed
        return results;
    }


     extractFieldNames(queryString) {
        const regex = /(\w+)=["'][^"']*["']/g;
        const fieldNames = [];
        let match;

        while ((match = regex.exec(queryString)) !== null) {
            fieldNames.push(match[1]);
        }

        return fieldNames;
    }

}

