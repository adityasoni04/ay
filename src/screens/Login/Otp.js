import { View, Dimensions, Text, SafeAreaView, TextInput, StatusBar, TouchableOpacity, Image, ScrollView, KeyboardAvoidingView, ImageBackground } from 'react-native'
import React, { useState, useContext } from 'react'
import style from '../../theme/style';
import { Colors } from '../../theme/color';
import { useNavigation } from '@react-navigation/native';
import { AppBar, HStack } from '@react-native-material/core';
import Icon from 'react-native-vector-icons/Ionicons';
import OtpInputs from 'react-native-otp-inputs'
import Clipboard from '@react-native-clipboard/clipboard'

const width = Dimensions.get('screen').width
const height = Dimensions.get('screen').height

export default function Otp() {
    const navigation = useNavigation();
    return (
        <SafeAreaView style={[style.area, {backgroundColor:Colors.bg}]}>
            <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : null} >
                <ImageBackground source={require('../../../assets/image/s2.png')} resizeMode='stretch' style={{ height: height / 2}} />

                <View style={[style.main, { borderTopLeftRadius: 20, borderTopRightRadius: 20,marginTop:-140 }]}>

                    <Image source={require('../../../assets/image/s3.png')} resizeMode='stretch' style={{ height: 100, width: 100, alignSelf: 'center', marginTop:-50 }} />
                    <ScrollView showsVerticalScrollIndicator={false} style={{ marginTop: 10 }}>

                        <Image source={require('../../../assets/image/s4.png')} resizeMode='stretch' style={{ height: 44, width: 44, }} />

                        <Text style={[style.r22, { marginTop: 15 }]}>Confirm your phone number</Text>

                        <Text style={[style.r14, { marginTop: 5, color: Colors.dis }]}>Your account has been successfully created.
                            To complete the process, please enter the verification code we sent you by phone number <Text style={[style.s14, {}]}>+56 932889274</Text> </Text>

                        <Text style={[style.r12, { marginTop: 10 }]}>Verification Code</Text>

                        <OtpInputs
                            Clipboard={Clipboard}
                            numberOfInputs={6}
                            selectionColor={Colors.primary}
                            style={{ flexDirection: 'row', justifyContent: 'space-evenly', }}
                            inputStyles={{
                                marginTop: 30,
                                marginBottom: 20,
                                textAlign: 'center',
                                height: 48,
                                width: 40,
                                fontSize: 20,
                                borderRadius: 8,
                                color: Colors.txt,
                                fontFamily: 'SF-Pro-Display-Bold',
                                backgroundColor: Colors.bord
                            }}
                        />

                        <Text style={[style.r14, { marginTop: 10, color: '#613BFF' ,textAlign:'center'}]}>Send again</Text>

                    </ScrollView>

                    <TouchableOpacity onPress={() => navigation.navigate('Start')}
                        style={[style.btn, { marginVertical: 20, flexDirection: 'row' }]}>
                        <Icon name='chevron-forward-circle-outline' size={24} color={Colors.secondary} />
                        <Text style={[style.btntxt,{marginLeft:5}]}>Confirm</Text>
                    </TouchableOpacity>

                </View>
            </KeyboardAvoidingView>
        </SafeAreaView>
    )
}