import { View, Text, ImageBackground, Modal, Dimensions, KeyboardAvoidingView, ScrollView, SafeAreaView, Image, TouchableOpacity, TextInput } from 'react-native'
import React, { useContext, useState } from 'react'
import { useNavigation } from '@react-navigation/native';
import style from '../../theme/style';
import { Colors } from '../../theme/color';
import { AppBar } from '@react-native-material/core';
import Icon from 'react-native-vector-icons/Ionicons';

const height = Dimensions.get('screen').height
const width = Dimensions.get('screen').width

export default function Team() {
    const navigation = useNavigation();
    return (
        <SafeAreaView style={[style.area, { backgroundColor: Colors.bg }]}>
            <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : null}>
                <ImageBackground source={require('../../../assets/image/a53.png')} resizeMode='stretch' style={{ flex: 1 }}>
                    <View style={[style.main, { backgroundColor: 'transparent', marginTop: Platform.OS === 'ios' ? 10 : 10, justifyContent: 'center' }]}>

                        <AppBar
                            elevation={0}
                            centerTitle={true}
                            title='My team'
                            titleStyle={[style.b12, { color: Colors.bg }]}
                            style={{ backgroundColor: 'transparent' }}
                            leading={<TouchableOpacity onPress={() => navigation.navigate('MyTabs')} >
                                <Icon name='chevron-back' size={22} color={Colors.bg} />
                            </TouchableOpacity>}
                            trailing={<TouchableOpacity >
                                <Icon name='ellipsis-vertical' size={20} color={Colors.bg} />
                            </TouchableOpacity>}
                        />

                        <ScrollView showsVerticalScrollIndicator={false} style={{ marginTop: 10, }}>

                            <View style={[style.list1, {}]}>
                                <Image source={require('../../../assets/image/a54.png')} resizeMode='stretch' style={{ height: 96, width: 96 }}></Image>
                                <View style={{ alignItems: 'center' }}>
                                    <Text style={[style.title, { color: Colors.bg }]}>1st</Text>
                                    <Text style={[style.r14, { color: Colors.bg }]}>Current place</Text>
                                </View>
                                <View style={{ alignItems: 'center', marginRight: 20 }}>
                                    <Text style={[style.title, { color: Colors.bg }]}>80%</Text>
                                    <Text style={[style.r14, { color: Colors.bg }]}>Win Rate</Text>
                                </View>
                            </View>

                            <Text style={[style.b16, { color: Colors.bg, marginTop: 15 }]}>Midas Evos</Text>

                            <View style={[style.list, { marginVertical: 40 }]}>
                                <Image source={require('../../../assets/image/a1.png')} resizeMode='stretch' style={{ height: 38, width: 38 }}></Image>
                                <Image source={require('../../../assets/image/a55.png')} resizeMode='stretch' style={{ height: 38, width: 38, marginHorizontal: 30 }}></Image>
                                <View style={[style.icon2, { borderRadius: 12, backgroundColor: Colors.primary, height: 38, width: 38 }]}>
                                    <Icon name='logo-twitter' size={20} color={Colors.bg} />
                                </View>
                            </View>

                            <Text style={[style.b16, { color: Colors.bg }]}>Main achievements</Text>

                            <TouchableOpacity  onPress={()=>navigation.navigate('LeaderB')} style={[style.list, { marginTop: 10 }]}>
                                <Image source={require('../../../assets/image/a57.png')} style={{ height: 40, width: 40 }}></Image>
                                <Text style={[style.r14, { color: Colors.bg, marginLeft: 10 }]}>Winner the international 5 championship</Text>
                            </TouchableOpacity>

                            <TouchableOpacity  onPress={()=>navigation.navigate('List')}>
                                <Text style={[style.b16, { color: Colors.bg, marginTop: 30 }]}>Team member</Text>
                            </TouchableOpacity>

                            <View style={{}}>
                                <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                                    <View style={[style.list, style.box, style.shadow, { backgroundColor: Colors.bg, shadowColor: Colors.dis, margin: 5, marginVertical: 20,  width: width / 1.4,}]}>
                                        <View style={{ flex: 1, marginRight:15}}>
                                            <Text style={[style.apptitle]}>Mallick</Text>
                                            <Text style={[style.m14, { flex: 1, color: Colors.dis, lineHeight: 18, marginTop: 5 }]}>16 age  |  230 matchs</Text>
                                            <Text style={[style.title,{marginTop:3,color:Colors.dis}]}>Gamer</Text> 
                                        </View>
                                        <Image source={require('../../../assets/image/a56.png')} resizeMode='stretch' style={{ height: 108, width: 72 }}></Image>
                                    </View>
                                    <View style={[style.list, style.box, style.shadow, { backgroundColor: Colors.bg, shadowColor: Colors.dis, margin: 5, marginVertical: 20,  width: width / 1.4,marginLeft:10}]}>
                                        <View style={{ flex: 1, marginRight:15}}>
                                            <Text style={[style.apptitle]}>Mallick</Text>
                                            <Text style={[style.m14, { flex: 1, color: Colors.dis, lineHeight: 18, marginTop: 5 }]}>16 age  |  230 matchs</Text>
                                            <Text style={[style.title,{marginTop:3,color:Colors.dis}]}>Gamer</Text> 
                                        </View>
                                        <Image source={require('../../../assets/image/a56.png')} resizeMode='stretch' style={{ height: 108, width: 72 }}></Image>
                                    </View>
                                </ScrollView>
                            </View>


                        </ScrollView>

                    </View>
                </ImageBackground>
            </KeyboardAvoidingView>
        </SafeAreaView>
    )
}