import { View, Text, ImageBackground, Modal, Dimensions, KeyboardAvoidingView, ScrollView, SafeAreaView, Image, TouchableOpacity, TextInput } from 'react-native'
import React, { useContext, useState } from 'react'
import { useNavigation } from '@react-navigation/native';
import style from '../../theme/style';
import { Colors } from '../../theme/color';
import { AppBar } from '@react-native-material/core';
import Icon from 'react-native-vector-icons/Ionicons';

const height = Dimensions.get('screen').height
const width = Dimensions.get('screen').width

export default function Desc() {
    const navigation = useNavigation();
    return (
        <SafeAreaView style={[style.area, { backgroundColor: Colors.bg }]}>
            <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : null}>
                <View style={[style.main, { backgroundColor: Colors.bg, marginTop: Platform.OS === 'ios' ? 10 : 0 }]}>

                    <AppBar
                        color={Colors.bg}
                        elevation={0}
                        centerTitle={true}
                        title='Description Game '
                        titleStyle={[style.b12, {}]}
                        leading={<TouchableOpacity onPress={() => navigation.navigate('User')} >
                            <Icon name='chevron-back' size={22} color={Colors.txt} />
                        </TouchableOpacity>}
                        trailing={<TouchableOpacity >
                            <Icon name='ellipsis-vertical' size={20} color={Colors.txt} />
                        </TouchableOpacity>}
                    />

                    <ScrollView showsVerticalScrollIndicator={false} style={{ marginTop: 10, }}>

                        <View style={{alignItems:'flex-end'}}>
                            <View style={[style.follow, { backgroundColor: Colors.purl }]}>
                                <Text style={[style.b12, { color: Colors.pur }]}>+ Follow</Text>
                            </View>
                        </View>

                        <View style={{marginTop:-30}}>
                            <Image source={require('../../../assets/image/a38.png')} resizeMode='stretch' style={{width:210,height:140}}></Image>
                        </View>

                        <View style={[style.list1,{marginTop:-50}]}>
                            <View style={{marginTop:30}}>
                                <View style={[style.icon1,{height:60,width:60,borderRadius:16, backgroundColor:Colors.yellow}]}>
                                    <Icon name='play-circle-outline' size={26} color={Colors.txt}></Icon>
                                </View>
                                <View style={[style.icon1,{height:60,width:60,borderRadius:16,backgroundColor:Colors.primary,marginVertical:15}]}>
                                    <Icon name='information-circle-outline' size={26} color={Colors.bg}></Icon>
                                </View>
                                <View style={[style.icon1,{height:60,width:60,borderRadius:16,backgroundColor:Colors.red}]}>
                                    <Icon name='log-in-outline' size={26} color={Colors.bg}></Icon>
                                </View>
                            </View>
                            <View>
                                <Image source={require('../../../assets/image/a39.png')} resizeMode='stretch' style={{width:275,height:320,marginRight:-40}}></Image>
                            </View>
                        </View>

                        <Text style={[style.apptitle,{color:Colors.txt,marginTop:10}]}>Clash of clan</Text>
                        <Text style={[style.b14,{marginTop:2}]}>A visual evolution</Text>

                        <View style={[style.boxo,{marginVertical:20}]}>
                            <Text style={[style.m14,{color:Colors.dis,lineHeight:20}]}>Clash of Clans is a freemium strategy mobile video game developed and published by Finnish game developer Supercell</Text>
                        </View>

                    </ScrollView>
                </View>
            </KeyboardAvoidingView>
        </SafeAreaView>
    )
}