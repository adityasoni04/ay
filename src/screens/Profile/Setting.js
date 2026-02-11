import { View, StyleSheet, Text, SafeAreaView, Dimensions, ImageBackground, TouchableOpacity, TextInput, Image, ScrollView, StatusBar, KeyboardAvoidingView, Switch } from 'react-native'
import React, { useState, useContext } from 'react'
import { AppBar } from '@react-native-material/core';
import Icon from 'react-native-vector-icons/Ionicons';
import { Colors } from '../../theme/color';
import style from '../../theme/style';
import { useNavigation } from '@react-navigation/native';

const width = Dimensions.get('screen').width
const height = Dimensions.get('screen').height

export default function Setting() {
    const navigation = useNavigation();
    return (
        <SafeAreaView style={[style.area, { backgroundColor: Colors.bg }]}>
            <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : null}>
                <View style={[style.main, { backgroundColor: Colors.bg, marginTop: Platform.OS === 'ios' ? 10 : 0 }]}>

                    <AppBar
                        color={Colors.bg}
                        elevation={0}
                        centerTitle={true}
                        title='Setting'
                        titleStyle={[style.b12, {}]}
                        leading={<TouchableOpacity onPress={() => navigation.navigate('MyTabs')} >
                            <Icon name='chevron-back' size={20} color={Colors.txt} />
                        </TouchableOpacity>}
                        trailing={<TouchableOpacity >
                            <Icon name='ellipsis-vertical' size={18} color={Colors.txt} />
                        </TouchableOpacity>}
                    />

                    <ScrollView showsVerticalScrollIndicator={false} style={{ marginTop: 10, }}>

                        <Text style={[style.b16, { color: Colors.txt, }]}>Basic settings</Text>

                        <View style={[style.box1,style.list, { marginTop: 20 ,padding:20}]}>
                            <Image source={require('../../../assets/image/a2.png')} resizeMode='stretch' style={{ height: 40, width: 40 }}></Image>
                            <View style={{ flex: 1, marginLeft: 15 }}>
                                <Text style={[style.b14]}>Information </Text>
                                <Text style={[style.m12, { color: Colors.dis, marginTop: 2 }]}>Personal information</Text>
                            </View>
                            <Icon name='chevron-forward' size={20} color={Colors.txt} />
                        </View>

                        <View style={[style.box1,style.list, { marginTop: 20 ,padding:20}]}>
                            <View style={[style.icon2]}>
                                <Icon name='refresh' size={16} color={Colors.bg} />
                            </View>
                            <View style={{ flex: 1, marginLeft: 15 }}>
                                <Text style={[style.b14]}>Share activity  </Text>
                                <Text style={[style.m12, { color: Colors.dis, marginTop: 2 }]}>Last changed 2 weeks ago</Text>
                            </View>
                            <Icon name='chevron-forward' size={20} color={Colors.txt} />
                        </View>

                        <View style={[style.box1,style.list, { marginTop: 20 ,padding:20}]}>
                            <View style={[style.icon2]}>
                                <Icon name='notifications-off-outline' size={16} color={Colors.bg} />
                            </View>
                            <View style={{ flex: 1, marginLeft: 15 }}>
                                <Text style={[style.b14]}>Push Notifications </Text>
                                <Text style={[style.m12, { color: Colors.dis, marginTop: 2 }]}>For messages, badges etc</Text>
                            </View>
                            <Icon name='chevron-forward' size={20} color={Colors.txt} />
                        </View>

                        <Text style={[style.b16, { color: Colors.txt, marginTop:20}]}>Play Game</Text>

                        <View style={[style.box1,style.list, { marginTop: 20 ,padding:20}]}>
                            <View style={[style.icon2]}>
                                <Icon name='play-circle-outline' size={18} color={Colors.bg} />
                            </View>
                            <View style={{ flex: 1, marginLeft: 15 }}>
                                <Text style={[style.b14]}>Channel setting </Text>
                                <Text style={[style.m12, { color: Colors.dis, marginTop: 2 }]}>For messages, badges etc</Text>
                            </View>
                            <Icon name='chevron-forward' size={20} color={Colors.txt} />
                        </View>

                        <View style={[style.box1,style.list, { marginTop: 20 ,padding:20}]}>
                            <Image source={require('../../../assets/image/a3.png')} resizeMode='stretch' style={{ height: 40, width: 40 }}></Image>
                            <View style={{ flex: 1, marginLeft: 15 }}>
                                <Text style={[style.b14]}>Security & Privacy </Text>
                                <Text style={[style.m12, { color: Colors.dis, marginTop: 2 }]}>For messages, badges etc</Text>
                            </View>
                            <Icon name='chevron-forward' size={20} color={Colors.txt} />
                        </View>

                        <View style={[style.box1, { marginVertical:25 ,padding:20}]}>
                            <View style={[style.list1]}>
                                <View style={[style.icon2, { borderRadius: 8 }]}>
                                    <Icon name='logo-facebook' size={22} color={Colors.bg} />
                                </View>
                                <View style={[style.icon2, { borderRadius: 8 }]}>
                                    <Icon name='logo-instagram' size={22} color={Colors.bg} />
                                </View>
                                <View style={[style.icon2, { borderRadius: 8 ,backgroundColor:Colors.primary}]}>
                                    <Icon name='logo-twitter' size={22} color={Colors.bg} />
                                </View>
                                <View style={[style.icon2, { borderRadius: 8 ,backgroundColor:Colors.red}]}>
                                    <Icon name='logo-youtube' size={22} color={Colors.bg} />
                                </View>
                                <View style={[style.icon2, { borderRadius: 8 }]}>
                                </View>
                            </View>
                            <Text style={[style.m12,{color:Colors.dis,textAlign:'center',marginTop:10}]}>Connect link social networking accounts</Text>
                        </View>


                    </ScrollView>
                </View>
            </KeyboardAvoidingView>
        </SafeAreaView>

    )
}