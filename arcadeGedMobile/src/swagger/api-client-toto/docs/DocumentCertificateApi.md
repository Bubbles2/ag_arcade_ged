# DocumentCertificateApi

All URIs are relative to *https://cr.com*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**readDocumentCertificate**](#readdocumentcertificate) | **GET** /v1/certificates/{identifier}/document | |

# **readDocumentCertificate**
> ReadDocumentCertificate200Response readDocumentCertificate()

Read in an unstructured format (PDF, image) a document such as a marriage certificate. Example: ``http://registry.com/v1/certificates/COCODYNAI2022318/document?format=json`` 

### Example

```typescript
import {
    DocumentCertificateApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new DocumentCertificateApi(configuration);

let identifier: string; //Unique Identity Certificate (OFFICE-CODE:CERTIFICATE-TYPE:YEAR:CERTIFICATE-NUMBER) (default to undefined)
let format: 'pdf' | 'json'; //The expected format of the document. If the document is not available at this format, it must be converted. TBD: one format for certificate data.  (default to undefined)

const { status, data } = await apiInstance.readDocumentCertificate(
    identifier,
    format
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **identifier** | [**string**] | Unique Identity Certificate (OFFICE-CODE:CERTIFICATE-TYPE:YEAR:CERTIFICATE-NUMBER) | defaults to undefined|
| **format** | [**&#39;pdf&#39; | &#39;json&#39;**]**Array<&#39;pdf&#39; &#124; &#39;json&#39;>** | The expected format of the document. If the document is not available at this format, it must be converted. TBD: one format for certificate data.  | defaults to undefined|


### Return type

**ReadDocumentCertificate200Response**

### Authorization

[BearerAuth](../README.md#BearerAuth)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: multipart/mixed, application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | The document(s) is/are found and returned, as binary data in a MIME multipart structure. |  -  |
|**400** | Invalid parameter |  -  |
|**401** | Client must be authenticated |  -  |
|**403** | Service forbidden |  -  |
|**404** | Unknown certificate |  -  |
|**415** | Unsupported format |  -  |
|**500** | Unexpected error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

