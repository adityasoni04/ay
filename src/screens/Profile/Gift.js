import { View, Text, ImageBackground, Modal, Dimensions, KeyboardAvoidingView, ScrollView, SafeAreaView, Image, TouchableOpacity, TextInput } from 'react-native'
import React, { useContext, useState } from 'react'
import { useNavigation } from '@react-navigation/native';
import style from '../../theme/style';
import { Colors } from '../../theme/color';
import { AppBar } from '@react-native-material/core';
import Icon from 'react-native-vector-icons/Ionicons';

const height = Dimensions.get('screen').height
const width = Dimensions.get('screen').width

export default function Gift() {
    const navigation = useNavigation();
    return (
        <SafeAreaView style={[style.area, { backgroundColor: Colors.bg }]}>
            <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : null}>
                <ImageBackground source={require('../../../assets/image/a23.png')} resizeMode='stretch' style={{ flex: 1 }}>
                    <View style={[style.main, { backgroundColor: 'transparent', marginTop: Platform.OS === 'ios' ? 10 : 0 ,justifyContent:'center'}]}>

                        <Image source={require('../../../assets/image/a22.png')} resizeMode='stretch' style={{width:180,height:160,alignSelf:'center',}}></Image>

                        <Text style={[style.title,{color:Colors.bg,textAlign:'center',marginTop:50}]}>Congrats!</Text>

                        <Text style={[style.m14,{color:Colors.bg,textAlign:'center',marginTop:15,lineHeight:20}]}>You unlocked a badge & {'\n'} earned {'\n'} +1000 free coins!</Text>

                        <TouchableOpacity onPress={() => navigation.navigate('Reward')}
                            style={[style.btn, { marginTop: 40, flexDirection: 'row',marginBottom:20 }]}>
                            <Icon name='chevron-forward-circle-outline' size={16} color={Colors.bg}></Icon>
                            <Text style={[style.btntxt, { marginLeft: 10 }]}>Share Results </Text>
                        </TouchableOpacity>

                        <TouchableOpacity onPress={() => navigation.navigate('MyTabs')}
                            style={[style.btn, { flexDirection: 'row',marginBottom:20 ,backgroundColor:Colors.bg}]}>
                            <Icon name='chevron-back' size={16} color={Colors.txt}></Icon>
                            <Text style={[style.btntxt, { marginLeft: 10 ,color:Colors.txt}]}>Back to Home </Text>
                        </TouchableOpacity>

                    </View>
                </ImageBackground>
            </KeyboardAvoidingView>
        </SafeAreaView>

    )
}