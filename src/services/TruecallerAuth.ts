import { NativeModules } from 'react-native';

const { TruecallerAuth } = NativeModules;

export interface TruecallerProfile {
  firstName: string;
  lastName: string;
  phoneNumber: string;
  email: string;
  accessToken: string;
  isVerified: boolean;
}

export interface TruecallerAuthService {
  initialize: () => Promise<string>;
  isUsable: () => Promise<boolean>;
  requestAuth: () => Promise<TruecallerProfile>;
}

// Check if the module is available
if (!TruecallerAuth) {
  console.error('TruecallerAuth native module is not available. Make sure you have rebuilt the app.');
}

export default TruecallerAuth as TruecallerAuthService;
