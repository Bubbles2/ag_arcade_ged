package com.arcadegedmobile;


import static androidx.core.app.ActivityCompat.startActivityForResult;
import static androidx.core.content.ContextCompat.startActivity;
import static com.facebook.react.bridge.UiThreadUtil.runOnUiThread;

import android.app.Activity;
import android.content.ContentProviderClient;
import android.content.ContentResolver;
import android.content.Context;
import android.content.DialogInterface;
import android.content.Intent;
import android.content.SharedPreferences;
import android.database.Cursor;
import android.graphics.Color;
import android.net.Uri;
import android.os.Bundle;
import android.os.CountDownTimer;
import android.os.ParcelFileDescriptor;
import android.os.storage.StorageManager;
import android.provider.OpenableColumns;
import android.provider.Settings;
import android.util.Log;
import android.widget.Toast;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;
import androidx.appcompat.app.AlertDialog;
import androidx.documentfile.provider.DocumentFile;

import com.facebook.react.bridge.ActivityEventListener;
import com.facebook.react.bridge.Arguments;
import com.facebook.react.bridge.Callback;
import com.facebook.react.bridge.Dynamic;
import com.facebook.react.bridge.Promise;
import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;
import com.facebook.react.bridge.ReadableMap;
import com.facebook.react.bridge.WritableMap;
import com.facebook.react.modules.core.DeviceEventManagerModule;
import com.facebook.react.modules.core.RCTNativeAppEventEmitter;
import com.google.gson.Gson;

import org.json.JSONObject;

import java.io.BufferedReader;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.InputStreamReader;
import java.nio.charset.StandardCharsets;
import java.time.OffsetDateTime;
import java.util.Arrays;
import java.util.Objects;

import cn.pedant.SweetAlert.SweetAlertDialog;
import android.util.Log;

public class ReactTools extends ReactContextBaseJavaModule
        implements ActivityEventListener, SweetAlertDialog.OnSweetClickListener {

    private Context context;
    private ReactContext reactContext;
    private String jsonConfig;
    private boolean devMode;

    // constructor
    public ReactTools(ReactApplicationContext reactContext) {
        super(reactContext);
        this.reactContext = reactContext;
        this.context = reactContext.getApplicationContext();
        reactContext.addActivityEventListener(this);
    }

    // Mandatory function getName that specifies the module name
    @Override
    public String getName() {
        return "ReactTools";
    }

    public long getSharePrefLong(String key) {
        return context.getSharedPreferences("preferences", Context.MODE_PRIVATE).getLong(key, -1);
    }

    public String getSharePrefString(String key) {
        return context.getSharedPreferences("preferences", Context.MODE_PRIVATE).getString(key, null);
    }

    public Boolean getSharePrefBool(String key) {
        return context.getSharedPreferences("preferences", Context.MODE_PRIVATE).getBoolean(key, false);
    }

    public Integer getSharePrefInt(String key, int defaultValue) {
        return context.getSharedPreferences("preferences", Context.MODE_PRIVATE).getInt(key, defaultValue);
    }

    @ReactMethod
    public void getSwaggerConfig(Promise promise) {
        WritableMap payload = Arguments.createMap();
        try{
            payload.putString("protocol",getSharePrefString("protocol") );
            payload.putString("baseUrl", getSharePrefString("baseUrl"));
            payload.putString("port", getSharePrefString("port"));
            payload.putString("basePath", getSharePrefString("basePath"));
            promise.resolve(payload);
        }catch (Exception ex){
            Log.e("ReactTools DFX2", " ------  getSwaggerConfig   "+ex.getCause());
            promise.reject(ex.getCause());
        }

    }

   

    public void saveSharePrefBool(String key, boolean value) {
        SharedPreferences sharedPref = context.getSharedPreferences("preferences", Context.MODE_PRIVATE);
        SharedPreferences.Editor editor = sharedPref.edit();

        editor.putBoolean(key, value).apply();
    }

    public void saveSharePrefString(String key, String value) {
        SharedPreferences sharedPref = context.getSharedPreferences("preferences", Context.MODE_PRIVATE);
        SharedPreferences.Editor editor = sharedPref.edit();

        editor.putString(key, value).apply();
    }

    public void saveSharePrefInt(String key, int value) {
        SharedPreferences sharedPref = context.getSharedPreferences("preferences", Context.MODE_PRIVATE);
        SharedPreferences.Editor editor = sharedPref.edit();

        editor.putInt(key, value).apply();
    }

    public void saveSharePrefLong(String key, long value) {
        SharedPreferences sharedPref = context.getSharedPreferences("preferences", Context.MODE_PRIVATE);
        SharedPreferences.Editor editor = sharedPref.edit();

        editor.putLong(key, value).apply();
    }
    @ReactMethod
    public void addListener(String eventName) {
        // Required for RN built-in Event Emitter. No-op
    }

    @ReactMethod
    public void removeListeners(Integer count) {
        // Required for RN built-in Event Emitter. No-op
    }
    @ReactMethod
    public void askUserPickConfigFile(){
        Activity currentActivity = getCurrentActivity();
        Log.e("ReactTools", "In Picker.");

        if (currentActivity == null) {
            Log.e("ReactTools", "Current activity is null, cannot launch picker.");
            return;
        }

        SweetAlertDialog alert = pushAlert("Import", "Import config file", SweetAlertDialog.NORMAL_TYPE, false, false, "ok", null);
        alert.setConfirmClickListener((sweetAlertDialog, b, b1) -> {
            alert.dismissWithAnimation();
            Intent intent = new Intent(Intent.ACTION_OPEN_DOCUMENT);
            intent.addCategory(Intent.CATEGORY_OPENABLE);
            intent.setType("application/json");

            Log.e("ReactTools", "Launching intent to pick file");

            currentActivity.startActivityForResult(intent, 1); // use activity directly
        });
    }



    public SweetAlertDialog pushAlert(String title, String message, int typeAlert, boolean confirmListener,
                                      boolean cancelListener, String confirmText, String cancelText) {

        SweetAlertDialog dialog = new SweetAlertDialog(getCurrentActivity(), typeAlert);
        dialog.setTitleText(title);
        dialog.setContentText(message);
        dialog.setCancelText(cancelText);
        dialog.setConfirmText(confirmText);
        dialog.setContainerWidth(800);
           dialog.setTitleTextSize(18);
           dialog.setContentTextSize(18);
           dialog.setConfirmButtonWidth(250);
           dialog.setConfirmButtonHeight(80);
           dialog.setConfirmButtonTextSize(12);
           dialog.setCancelButtonWidth(180);
           dialog.setCancelButtonHeight(80);
           dialog.setCancelButtonTextSize(12);

        if (confirmListener) {
            dialog.setConfirmClickListener(this);
        }
        if (cancelListener) {
            dialog.setCancelClickListener(this);
        }
        dialog.show();

        return dialog;

    }



    @Override
    public void onActivityResult(Activity activity, int requestCode, int resultCode, Intent data) {
        Log.e("ReactToolsDF1", "DFX Save stuff: " + requestCode);
        if (requestCode == 1 && resultCode == Activity.RESULT_OK) {
            Log.e("ReactToolsDF2", "DFX Save stuff: " + requestCode);

            Uri uri = null;
            if (data != null) {
                uri = data.getData();
                // Persist permission if you need long-term access
                context.getContentResolver().takePersistableUriPermission(uri,
                        Intent.FLAG_GRANT_READ_URI_PERMISSION);
                Log.e("ReactToolsDF", "DFX Save stuff: " + uri.toString());
                saveConfigFileData(uri);
            }
        }
        
    }

    @ReactMethod
    public boolean isConfigFileImported(){
        if(getSharePrefString("protocol") == null ){
            return false;
        }
        if(getSharePrefString("baseUrl") == null ){
            return false;
        }
        if(getSharePrefString("basePath") == null ){
            return false;
        }
        if(getSharePrefString("port") == null ){
            return false;
        }
        return true;
    }


    private String getFileNameFromUri(Uri uri) {
        String result = null;
        if ("content".equals(uri.getScheme())) {
            Cursor cursor = context.getContentResolver().query(uri, null, null, null, null);
            try {
                if (cursor != null && cursor.moveToFirst()) {
                    int nameIndex = cursor.getColumnIndex(OpenableColumns.DISPLAY_NAME);
                    if (nameIndex != -1) {
                        result = cursor.getString(nameIndex);
                    }
                }
            } finally {
                if (cursor != null) {
                    cursor.close();
                }
            }
        }

        if (result == null) {
            result = uri.getLastPathSegment();
        }

        return result;
    }






    @Override
    public void onNewIntent(Intent intent) {

    }


    public void saveConfigFileData(Uri uri) {
        try {
            Log.d("ReactTools", "Reading config file from URI: " + uri.toString());

            FileManager manager = new FileManager(getCurrentActivity());
            String config = manager.readJsonStringFromUri(uri);
            Log.d("ReactTools", "Raw config JSON: " + config);

            if (manager.isValidJson(config)) {
                JSONObject jsonObject = new JSONObject(config);
                JSONObject swagger = jsonObject.optJSONObject("swagger");

                if (swagger != null) {
                    String protocol = swagger.optString("protocol");
                    String port = swagger.optString("port");
                    String basePath = swagger.optString("basePath");
                    String baseUrl = swagger.optString("baseUrl");

                    Log.d("ReactTools", "Parsed values → protocol: " + protocol + ", port: " + port + ", basePath: " + basePath + ", baseUrl: " + baseUrl);

                    saveSharePrefString("protocol", protocol);
                    saveSharePrefString("port", port);
                    saveSharePrefString("basePath", basePath);
                    saveSharePrefString("baseUrl", baseUrl);
                } else {
                    Log.w("ReactTools", "No 'swagger' object found in JSON.");
                }

                sendEventTaskFinished("importConfig");
            } else {
                Log.e("ReactTools", "Invalid JSON format.");
            }
        } catch (Exception e) {
            Log.e("ReactTools", "Error reading file from URI: " + e.getLocalizedMessage(), e);
        }
    }


    @ReactMethod
    public void showToast(String text){
        Toast.makeText(context, text, Toast.LENGTH_SHORT).show();
    }

    private void sendEventTaskFinished(String taskName) {
        // Create map for params
        WritableMap payload = Arguments.createMap();
        // Get EventEmitter from context and send event thanks to it
        payload.putBoolean("finish", true);

        reactContext
                .getJSModule(RCTNativeAppEventEmitter.class)
                .emit(taskName, payload);
    }






    @Override
    public void onClick(SweetAlertDialog sweetAlertDialog, boolean b, boolean b1) {

    }
}
