package com.genesis;

import android.app.Activity;
import android.graphics.Color;
import android.util.Log;
import androidx.annotation.NonNull;
import androidx.annotation.Nullable;
import androidx.fragment.app.FragmentActivity;
import android.content.Intent;

import com.facebook.react.bridge.Arguments;
import com.facebook.react.bridge.Promise;
import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;
import com.facebook.react.bridge.WritableMap;
import com.facebook.react.bridge.ActivityEventListener;
import com.facebook.react.bridge.BaseActivityEventListener;

import com.truecaller.android.sdk.ITrueCallback;
import com.truecaller.android.sdk.TrueError;
import com.truecaller.android.sdk.TrueProfile;
import com.truecaller.android.sdk.TruecallerSDK;
import com.truecaller.android.sdk.TruecallerSdkScope;

public class TruecallerAuthModule extends ReactContextBaseJavaModule {
    private static final String TAG = "TruecallerAuthModule";
    private static final int RC_TRUECALLER = 100;
    private Promise mAuthPromise;
    private boolean isInitialized = false;

    private final ActivityEventListener mActivityEventListener = new BaseActivityEventListener() {
        @Override
        public void onActivityResult(Activity activity, int requestCode, int resultCode, Intent data) {
            if (requestCode == RC_TRUECALLER) {
                TruecallerSDK.getInstance().onActivityResultObtained((FragmentActivity) activity, requestCode, resultCode, data);
            }
        }
    };

    private final ITrueCallback sdkCallback = new ITrueCallback() {
        @Override
        public void onSuccessProfileShared(@NonNull TrueProfile trueProfile) {
            Log.d(TAG, "Truecaller profile received: " + trueProfile.firstName);
            
            if (mAuthPromise != null) {
                WritableMap userMap = Arguments.createMap();
                userMap.putString("firstName", trueProfile.firstName);
                userMap.putString("lastName", trueProfile.lastName);
                userMap.putString("phoneNumber", trueProfile.phoneNumber);
                userMap.putString("email", trueProfile.email != null ? trueProfile.email : "");
                userMap.putString("accessToken", trueProfile.accessToken);
                userMap.putBoolean("isVerified", true);
                
                mAuthPromise.resolve(userMap);
                mAuthPromise = null;
            }
        }

        @Override
        public void onFailureProfileShared(@NonNull TrueError trueError) {
            Log.e(TAG, "Truecaller error: " + trueError.getErrorType());
            
            if (mAuthPromise != null) {
                mAuthPromise.reject(
                    String.valueOf(trueError.getErrorType()),
                    "Truecaller error: " + trueError.getErrorType()
                );
                mAuthPromise = null;
            }
        }

        @Override
        public void onVerificationRequired(@Nullable TrueError trueError) {
            Log.d(TAG, "Verification required");
            
            if (mAuthPromise != null) {
                String errorMsg = trueError != null ? 
                    "Phone verification required: " + trueError.getErrorType() : 
                    "Phone verification is required";
                mAuthPromise.reject("VERIFICATION_REQUIRED", errorMsg);
                mAuthPromise = null;
            }
        }
    };

    public TruecallerAuthModule(ReactApplicationContext reactContext) {
        super(reactContext);
        reactContext.addActivityEventListener(mActivityEventListener);
    }

    @Override
    public String getName() {
        return "TruecallerAuth";
    }

    @ReactMethod
    public void initialize(Promise promise) {
        try {
            Activity currentActivity = getCurrentActivity();
            if (currentActivity == null) {
                promise.reject("NO_ACTIVITY", "Activity doesn't exist");
                return;
            }

            if (isInitialized) {
                Log.d(TAG, "Truecaller SDK already initialized");
                promise.resolve("Already initialized");
                return;
            }

            TruecallerSdkScope trueScope = new TruecallerSdkScope.Builder(currentActivity, sdkCallback)
                    .consentMode(TruecallerSdkScope.CONSENT_MODE_BOTTOMSHEET)
                    .consentTitleOption(TruecallerSdkScope.SDK_CONSENT_TITLE_GET_STARTED)
                    .footerType(TruecallerSdkScope.FOOTER_TYPE_SKIP)
                    .sdkOptions(TruecallerSdkScope.SDK_OPTION_WITHOUT_OTP)
                    .loginTextPrefix(TruecallerSdkScope.LOGIN_TEXT_PREFIX_TO_GET_STARTED)
                    .loginTextSuffix(TruecallerSdkScope.LOGIN_TEXT_SUFFIX_PLEASE_LOGIN)
                    .ctaTextPrefix(TruecallerSdkScope.CTA_TEXT_PREFIX_USE)
                    .buttonShapeOptions(TruecallerSdkScope.BUTTON_SHAPE_ROUNDED)
                    .privacyPolicyUrl("https://www.example.com/privacy")
                    .termsOfServiceUrl("https://www.example.com/terms")
                    .buttonColor(Color.parseColor("#0ABAC9"))
                    .buttonTextColor(Color.WHITE)
                    .build();

            TruecallerSDK.init(trueScope);
            isInitialized = true;
            Log.d(TAG, "Truecaller SDK initialized successfully");
            promise.resolve("Truecaller SDK initialized successfully");
        } catch (Exception e) {
            Log.e(TAG, "Failed to initialize Truecaller SDK", e);
            promise.reject("INIT_ERROR", "Failed to initialize: " + e.getMessage(), e);
        }
    }

    @ReactMethod
    public void isUsable(Promise promise) {
        try {
            if (!isInitialized) {
                promise.resolve(false);
                return;
            }
            
            boolean usable = TruecallerSDK.getInstance().isUsable();
            Log.d(TAG, "Truecaller isUsable: " + usable);
            promise.resolve(usable);
        } catch (Exception e) {
            Log.e(TAG, "Failed to check Truecaller availability", e);
            promise.resolve(false);
        }
    }

    @ReactMethod
    public void requestAuth(Promise promise) {
        Activity currentActivity = getCurrentActivity();
        
        if (currentActivity == null) {
            promise.reject("NO_ACTIVITY", "Activity doesn't exist");
            return;
        }

        if (!isInitialized) {
            promise.reject("NOT_INITIALIZED", "Please call initialize() first");
            return;
        }

        mAuthPromise = promise;

        try {
            Log.d(TAG, "Requesting Truecaller authentication");
            TruecallerSDK.getInstance().getUserProfile((FragmentActivity) currentActivity);
        } catch (Exception e) {
            Log.e(TAG, "Failed to request authentication", e);
            promise.reject("AUTH_ERROR", "Failed to request authentication: " + e.getMessage(), e);
            mAuthPromise = null;
        }
    }
}
