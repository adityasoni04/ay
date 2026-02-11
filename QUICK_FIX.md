# Quick Fix for Truecaller Integration

The Truecaller SDK dependency is not resolving. Here's how to fix it:

## Option 1: Use Maven Central Repository (Recommended)

Add this to your `android/build.gradle`:

```groovy
allprojects {
    repositories {
        google()
        mavenCentral()
        maven { url 'https://jitpack.io' }
    }
}
```

## Option 2: Manual SDK Download

1. Download the Truecaller SDK AAR from: https://github.com/truecaller/android-sdk
2. Place it in `android/app/libs/`
3. Update `android/app/build.gradle`:

```groovy
dependencies {
    implementation files('libs/truecaller-sdk-2.7.0.aar')
    // ... other dependencies
}
```

## Option 3: Simplify - Remove Truecaller, Use Phone Auth

Since the SDK is causing issues, let's create a simpler phone-based auth:

Run these commands:
```bash
cd GenesisReact
npm install @react-native-firebase/auth @react-native-firebase/app
```

This will give you OTP-based phone authentication that works reliably.

## Current Issue

The Truecaller SDK version 2.6.0 or 2.7.0 may not be available on Maven Central. 

Try running:
```bash
cd android
./gradlew app:dependencies --configuration debugCompileClasspath | grep truecaller
```

This will show if the dependency can be resolved.
