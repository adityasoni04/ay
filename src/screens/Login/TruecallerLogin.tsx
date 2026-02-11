import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  SafeAreaView,
  TouchableOpacity,
  Image,
  ImageBackground,
  Alert,
  ActivityIndicator,
  Dimensions,
} from 'react-native';
import { useNavigation, NavigationProp } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/Ionicons';
import style from '../../theme/style';
import { Colors } from '../../theme/color';
import TruecallerAuth, { TruecallerProfile } from '../../services/TruecallerAuth';

const width = Dimensions.get('screen').width;
const height = Dimensions.get('screen').height;

type RootStackParamList = {
  MyTabs: undefined;
  TruecallerLogin: undefined;
};

export default function TruecallerLogin() {
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();
  const [loading, setLoading] = useState(false);
  const [isTruecallerAvailable, setIsTruecallerAvailable] = useState(false);
  const [initializing, setInitializing] = useState(true);

  useEffect(() => {
    initializeTruecaller();
  }, []);

  const initializeTruecaller = async () => {
    try {
      if (!TruecallerAuth) {
        console.error('TruecallerAuth module not found');
        Alert.alert(
          'Module Error',
          'Truecaller module is not linked. Please rebuild the app.',
          [{ text: 'OK', onPress: () => setInitializing(false) }]
        );
        return;
      }

      console.log('Initializing Truecaller SDK...');
      const result = await TruecallerAuth.initialize();
      console.log('Truecaller initialized:', result);
      
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const isAvailable = await TruecallerAuth.isUsable();
      console.log('Truecaller isUsable:', isAvailable);
      setIsTruecallerAvailable(isAvailable);
    } catch (error) {
      console.error('Truecaller initialization error:', error);
      Alert.alert('Error', 'Failed to initialize Truecaller: ' + error);
    } finally {
      setInitializing(false);
    }
  };

  const handleTruecallerLogin = async () => {
    if (initializing) {
      Alert.alert('Please Wait', 'SDK is still initializing...');
      return;
    }

    setLoading(true);
    try {
      console.log('Requesting Truecaller authentication...');
      const profile: TruecallerProfile = await TruecallerAuth.requestAuth();
      
      console.log('Truecaller Profile:', profile);
      
      Alert.alert(
        'Login Successful',
        `Welcome ${profile.firstName} ${profile.lastName}!\nPhone: ${profile.phoneNumber}`,
        [
          {
            text: 'Continue',
            onPress: () => navigation.navigate('MyTabs'),
          },
        ]
      );
    } catch (error: any) {
      console.error('Truecaller auth error:', error);
      
      if (error.code === 'NOT_INITIALIZED') {
        Alert.alert('Error', 'SDK not initialized. Please restart the app.');
      } else if (error.code === 'VERIFICATION_REQUIRED') {
        Alert.alert('Verification Required', 'Please verify your phone number');
      } else if (error.code === '0') {
        Alert.alert('Cancelled', 'Login was cancelled');
      } else {
        Alert.alert('Authentication Failed', error.message || 'Please try again');
      }
    } finally {
      setLoading(false);
    }
  };

  if (initializing) {
    return (
      <SafeAreaView style={[style.area, { justifyContent: 'center', alignItems: 'center' }]}>
        <ActivityIndicator size="large" color={Colors.primary} />
        <Text style={[style.r14, { color: Colors.txt, marginTop: 10 }]}>
          Initializing...
        </Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[style.area, {}]}>
      <ImageBackground
        source={require('../../../assets/image/s1.png')}
        resizeMode="stretch"
        style={{ flex: 1, justifyContent: 'center', paddingHorizontal: 20 }}
      >
        <View style={{ alignItems: 'center', marginBottom: 50 }}>
          <Image
            source={require('../../../assets/image/s5.png')}
            resizeMode="stretch"
            style={{ height: 120, width: 120, marginBottom: 20 }}
          />
          <Text style={[style.title, { color: Colors.secondary, textAlign: 'center' }]}>
            Genesis Game Store
          </Text>
          <Text style={[style.r14, { color: Colors.secondary, textAlign: 'center', marginTop: 10 }]}>
            Login with Truecaller to get started
          </Text>
        </View>

        <TouchableOpacity
          onPress={handleTruecallerLogin}
          disabled={loading}
          style={[
            style.btn,
            {
              marginVertical: 20,
              flexDirection: 'row',
              backgroundColor: Colors.primary,
              alignItems: 'center',
              justifyContent: 'center',
            },
          ]}
        >
          {loading ? (
            <ActivityIndicator size="small" color={Colors.secondary} />
          ) : (
            <>
              <Icon name="shield-checkmark" size={24} color={Colors.secondary} />
              <Text style={[style.btntxt, { marginLeft: 10 }]}>
                Continue with Truecaller
              </Text>
            </>
          )}
        </TouchableOpacity>

        {!isTruecallerAvailable && !loading && (
          <View
            style={{
              backgroundColor: 'rgba(255, 165, 0, 0.2)',
              padding: 15,
              borderRadius: 10,
              marginTop: 10,
            }}
          >
            <Text style={[style.r12, { color: Colors.secondary, textAlign: 'center' }]}>
              Truecaller app not detected. Install Truecaller to use this login method.
            </Text>
          </View>
        )}

        <View style={{ marginTop: 30, alignItems: 'center' }}>
          <Text style={[style.r12, { color: Colors.secondary, opacity: 0.7 }]}>
            By continuing, you agree to our Terms & Privacy Policy
          </Text>
        </View>
      </ImageBackground>
    </SafeAreaView>
  );
}
