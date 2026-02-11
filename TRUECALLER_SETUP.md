# Truecaller Integration Setup Guide

## Overview
This app uses Truecaller SDK for authentication. Users can login with their Truecaller account with a single tap.

## Prerequisites
1. Truecaller app must be installed on the device
2. You need a Truecaller Partner Key from Truecaller Developer Console

## Setup Steps

### 1. Get Truecaller Partner Key
1. Visit [Truecaller Developer Console](https://developer.truecaller.com/)
2. Create an account or login
3. Create a new app and get your Partner Key
4. Note down your Partner Key

### 2. Update Partner Key in Code
Open `GenesisReact/src/screens/Login/TruecallerLogin.tsx` and replace:
```typescript
await TruecallerAuth.initialize('YOUR_PARTNER_KEY', 'Genesis Game Store');
```
with your actual Partner Key:
```typescript
await TruecallerAuth.initialize('YOUR_ACTUAL_PARTNER_KEY_HERE', 'Genesis Game Store');
```

### 3. Build and Run

#### For Android:
```bash
cd GenesisReact
npm install
npx react-native run-android
```

## How It Works

1. **Splash Screen** (4 seconds) → **TruecallerLogin Screen**
2. User taps "Continue with Truecaller"
3. Truecaller SDK opens consent screen
4. User approves and profile data is returned
5. App navigates to Home screen (MyTabs)

## User Profile Data Received
- First Name
- Last Name
- Phone Number
- Email
- Access Token
- Verification Status

## Testing

### With Truecaller Installed:
- The login button will be enabled
- Tapping it will open Truecaller consent screen
- After approval, user data is received and user is logged in

### Without Truecaller:
- The login button will be disabled
- A message will prompt user to install Truecaller

## Troubleshooting

### "Truecaller Not Available" Error
- Ensure Truecaller app is installed on the device
- Check that the device has a valid phone number registered with Truecaller

### Build Errors
- Clean the build: `cd android && ./gradlew clean && cd ..`
- Rebuild: `npx react-native run-android`

### SDK Initialization Failed
- Verify your Partner Key is correct
- Check internet connection
- Ensure all permissions are granted in AndroidManifest.xml

## Files Modified/Created

### Android Native:
- `android/app/build.gradle` - Added Truecaller SDK dependency
- `android/app/src/main/java/com/genesis/TruecallerAuthModule.java` - Native module
- `android/app/src/main/java/com/genesis/TruecallerAuthPackage.java` - Package registration
- `android/app/src/main/java/com/genesis/MainApplication.kt` - Registered package
- `android/app/src/main/AndroidManifest.xml` - Added permissions

### React Native:
- `src/services/TruecallerAuth.ts` - TypeScript bridge
- `src/screens/Login/TruecallerLogin.tsx` - Login screen UI
- `src/navigator/StackNavigator.js` - Added route

## Security Notes
- Never commit your Partner Key to version control
- Consider using environment variables for production
- Validate user data on your backend server
- Store access tokens securely

## Next Steps
1. Implement user session management (AsyncStorage/Redux)
2. Add backend API integration to verify Truecaller tokens
3. Handle logout functionality
4. Add error tracking and analytics
