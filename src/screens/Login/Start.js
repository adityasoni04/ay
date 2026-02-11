import { View, Dimensions, Text, SafeAreaView, TextInput, StatusBar, TouchableOpacity, Image, ScrollView, KeyboardAvoidingView, ImageBackground } from 'react-native'
import React, { useState, useContext } from 'react'
import style from '../../theme/style';
import { Colors } from '../../theme/color';
import { useNavigation } from '@react-navigation/native';
import { AppBar, HStack } from '@react-native-material/core';
import Icon from 'react-native-vector-icons/Ionicons';

const width = Dimensions.get('screen').width
const height = Dimensions.get('screen').height

export default function Start() {
    const navigation = useNavigation();
    return (
        <SafeAreaView style={[style.area, {}]}>
            <ImageBackground source={require('../../../assets/image/s1.png')} resizeMode='stretch' style={{ flex: 1, justifyContent: 'center', paddingHorizontal:20}}>

                <Image source={require('../../../assets/image/s5.png')} resizeMode='stretch' style={{ height: 100, width: 100, alignSelf: 'center', }} />
                <Text style={[style.r22, { color: Colors.secondary, textAlign: 'center' }]}>Nick R. Bocker</Text>
                <Text style={[style.r14, { color: Colors.secondary,textAlign:'center' }]}>Your account is ready! Tap on Get Started to proceed.</Text>
                <TouchableOpacity onPress={() => navigation.navigate('MyTabs')}
                    style={[style.btn, { marginVertical: 20, marginTop:50,flexDirection: 'row' }]}>
                    <Icon name='chevron-forward-circle-outline' size={24} color={Colors.secondary} />
                    <Text style={[style.btntxt, { marginLeft: 5 }]}>Get Start</Text>
                </TouchableOpacity>
            </ImageBackground>
        </SafeAreaView>
    )
}