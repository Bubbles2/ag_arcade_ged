package com.arcadegedmobile;

import android.app.Activity;
import android.content.Intent;
import android.net.Uri;
import android.os.Build;
import android.provider.DocumentsContract;
import android.util.Log;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;


import com.facebook.react.bridge.ActivityEventListener;
import com.facebook.react.bridge.Callback;
import com.facebook.react.bridge.Promise;
import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;

import java.io.File;
import android.net.Uri;
import android.content.ContentResolver;
import java.io.FileInputStream;
import java.io.OutputStream;
import java.io.IOException;


public class SaveFileModule extends ReactContextBaseJavaModule implements ActivityEventListener {

    private static final int SAVE_FILE_REQUEST_CODE = 12345;
    private Promise saveFilePromise;

    public SaveFileModule(ReactApplicationContext reactContext) {
        super(reactContext);
        reactContext.addActivityEventListener(this);
    }

    @NonNull
    @Override
    public String getName() {
        return "SaveFileModule";
    }
    @ReactMethod
    public void saveToUri(String filePath, String contentUri, Promise promise) {
        try {
            File file = new File(filePath);
            FileInputStream inputStream = new FileInputStream(file);
            Uri uri = Uri.parse(contentUri);

            ContentResolver resolver = getReactApplicationContext().getContentResolver();
            OutputStream outputStream = resolver.openOutputStream(uri);

            if (outputStream == null) {
                promise.reject("OUTPUT_STREAM_ERROR", "Failed to open output stream for URI");
                return;
            }

            byte[] buffer = new byte[4096];
            int bytesRead;
            while ((bytesRead = inputStream.read(buffer)) != -1) {
                outputStream.write(buffer, 0, bytesRead);
            }

            inputStream.close();
            outputStream.close();

            promise.resolve("File saved successfully");
        } catch (Exception e) {
            promise.reject("SAVE_ERROR", e.getMessage(), e);
        }
    }

    @ReactMethod
    public void openSaveDialog(String defaultName, String mimeType, Promise promise) {
        Activity currentActivity = getCurrentActivity();
        if (currentActivity == null) {
            promise.reject("NO_ACTIVITY", "No current activity");
            return;
        }

        saveFilePromise = promise;

        Intent intent = new Intent(Intent.ACTION_CREATE_DOCUMENT);
        intent.addCategory(Intent.CATEGORY_OPENABLE);
        intent.setType(mimeType);
        intent.putExtra(Intent.EXTRA_TITLE, defaultName);

        currentActivity.startActivityForResult(intent, SAVE_FILE_REQUEST_CODE);
    }

    @Override
    public void onActivityResult(Activity activity, int requestCode, int resultCode, @Nullable Intent data) {
        if (requestCode == SAVE_FILE_REQUEST_CODE && saveFilePromise != null) {
            if (resultCode == Activity.RESULT_OK && data != null) {
                Uri uri = data.getData();
                saveFilePromise.resolve(uri.toString());
            } else {
                saveFilePromise.reject("CANCELLED", "User cancelled save dialog");
            }
            saveFilePromise = null;
        }
    }

    @Override
    public void onNewIntent(Intent intent) {}
}
