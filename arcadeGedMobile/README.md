
App Name: arcade-ged-mobile


This is a new [**React Native**](https://reactnative.dev) project, bootstrapped using [`@react-native-community/cli`](https://github.com/react-native-community/cli).

# Getting Started

> **Note**: Make sure you have completed the [Set Up Your Environment](https://reactnative.dev/docs/set-up-your-environment) guide before proceeding.

## Step 1: Start Metro

First, you will need to run **Metro**, the JavaScript build tool for React Native.

To start the Metro dev server, run the following command from the root of your React Native project:

```sh
# Using npm
npm start

# OR using Yarn
yarn start
```

## Step 2: Build and run your app

With Metro running, open a new terminal window/pane from the root of your React Native project, and use one of the following commands to build and run your Android or iOS app:

### Android

```sh
# Using npm
npm run android

# OR using Yarn
yarn android
```

### iOS

For iOS, remember to install CocoaPods dependencies (this only needs to be run on first clone or after updating native deps).

The first time you create a new project, run the Ruby bundler to install CocoaPods itself:

```sh
bundle install
```

Then, and every time you update your native dependencies, run:

```sh
bundle exec pod install
```

For more information, please visit [CocoaPods Getting Started guide](https://guides.cocoapods.org/using/getting-started.html).

```sh
# Using npm
npm run ios

# OR using Yarn
yarn ios
```

If everything is set up correctly, you should see your new app running in the Android Emulator, iOS Simulator, or your connected device.

This is one way to run your app — you can also build it directly from Android Studio or Xcode.

## Step 3: Modify your app

Now that you have successfully run the app, let's make changes!

Open `App.tsx` in your text editor of choice and make some changes. When you save, your app will automatically update and reflect these changes — this is powered by [Fast Refresh](https://reactnative.dev/docs/fast-refresh).

When you want to forcefully reload, for example to reset the state of your app, you can perform a full reload:

- **Android**: Press the <kbd>R</kbd> key twice or select **"Reload"** from the **Dev Menu**, accessed via <kbd>Ctrl</kbd> + <kbd>M</kbd> (Windows/Linux) or <kbd>Cmd ⌘</kbd> + <kbd>M</kbd> (macOS).
- **iOS**: Press <kbd>R</kbd> in iOS Simulator.

## Congratulations! :tada:

You've successfully run and modified your React Native App. :partying_face:

### Now what?

- If you want to add this new React Native code to an existing application, check out the [Integration guide](https://reactnative.dev/docs/integration-with-existing-apps).
- If you're curious to learn more about React Native, check out the [docs](https://reactnative.dev/docs/getting-started).

# Troubleshooting

If you're having issues getting the above steps to work, see the [Troubleshooting](https://reactnative.dev/docs/troubleshooting) page.

# Learn More

To learn more about React Native, take a look at the following resources:

- [React Native Website](https://reactnative.dev) - learn more about React Native.
- [Getting Started](https://reactnative.dev/docs/environment-setup) - an **overview** of React Native and how setup your environment.
- [Learn the Basics](https://reactnative.dev/docs/getting-started) - a **guided tour** of the React Native **basics**.
- [Blog](https://reactnative.dev/blog) - read the latest official React Native **Blog** posts.
- [`@facebook/react-native`](https://github.com/facebook/react-native) - the Open Source; GitHub **repository** for React Native.

# Project Documentation

## Services & Functions

### SearchServices (`src/services/SearchServices.js`)
Service for handling search operations, configuration fetching, and document retrieval.

| Function | Description |
|----------|-------------|
| `init()` | Initializes the service by loading `baseUrl` and `auth` headers from AsyncStorage. |
| `buildUrl(path)` | Constructs the full API URL using the stored `baseUrl`. |
| `apiRequest(path)` | Unified method for making API requests with valid headers. |
| `fetchConfigFile()` | Fetches the XML configuration file from the server. |
| `fetchAppStatus()` | Checks the health status of the application. |
| `fetchContentTypeInfo(xmlString)` | Parses XML to extract content type codes and fetches their configuration. |
| `extendedSearch(searchPath, contentTypeCode)` | Performs an extended search query. |
| `getDocById(refAirs)` | Retrieves document details using its reference ID (`refAirs`). |
| `getAttachByDocId(refAirs)` | Fetches attachments associated with a specific document. |
| `fetchStatus()` | Fetches the system status (proxy post to `/fetchStatus`). |

### DocumentProcessor (`src/services/DocumentProcessor.js`)
Helper class for processing and filtering document search results.

| Function | Description |
|----------|-------------|
| `constructor(documents)` | Initializes the processor with a list of documents. |
| `processDocuments(searchQry)` | Filters documents based on search query matching fields. |
| `extractFieldNames(queryString)` | Extracts field names from a query string (e.g., `field='value'`). |

### UserService (`src/services/UserService.ts`)
Service for user-related operations using the Swagger API client.

| Function | Description |
|----------|-------------|
| `getAllUsers()` | Fetches a list of all users. |
| `getUserById(id)` | Fetches details of a specific user by ID. |
| `fetchStatus()` | Checks connection status and debugs authentication headers. |

### ParseData (`src/services/parseData.js`)
Utility class for parsing XML and JSON data related to content flows.

| Function | Description |
|----------|-------------|
| `parseContentType(xml)` | Parses XML to extract flows and content type associations. |
| `parseFieldInfo(jsonData)` | Extracts text fields from content type JSON data. |
| `extractFlowAndContentTypeCodes(xmlString)` | robustly extracts flow and content type codes from XML. |
| `extractCodeFromXml(xmlString)` | Extracts specific content type codes from XML. |

### API Utils (`src/utils/apiUtils.ts`)
Utility functions for handling API responses and errors.

| Function | Description |
|----------|-------------|
| `handleApiError(error)` | Standardized error handler for API requests. Parses both server responses and network errors. |
