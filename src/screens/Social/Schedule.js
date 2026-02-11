import { View, Dimensions, Text, SafeAreaView, Modal, TextInput, StatusBar, TouchableOpacity, Image, ScrollView, KeyboardAvoidingView, ImageBackground } from 'react-native'
import React, { useState, useContext } from 'react'
import style from '../../theme/style';
import { Colors } from '../../theme/color';
import { useNavigation } from '@react-navigation/native';
import { AppBar, HStack } from '@react-native-material/core';
import Icon from 'react-native-vector-icons/Ionicons';

const width = Dimensions.get('screen').width
const height = Dimensions.get('screen').height

export default function Schedule() {
    const navigation = useNavigation();
    return (
        <SafeAreaView style={[style.area,]}>
            <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : null} >
                <View style={[style.main, { marginTop: 10, }]}>

                    <AppBar
                        elevation={0}
                        color={Colors.bg}
                        centerTitle={true}
                        title={<Text style={[style.r12, {}]}>Schedule</Text>}
                        leading={<TouchableOpacity onPress={() => navigation.navigate('MyTabs')}>
                            <Icon name='chevron-back' size={22} color={Colors.txt} />
                        </TouchableOpacity>}
                        trailing={<HStack>
                            <Image source={require('../../../assets/image/s6.png')} resizeMode='stretch' style={{ height: 20, width: 20, }} />
                            <Icon name='ellipsis-vertical' size={20} color={Colors.txt} style={{ marginLeft: 10 }} />
                        </HStack>}
                    />

                    <ScrollView showsVerticalScrollIndicator={false} style={{ marginTop: 15 }}>

                        <View>
                            <Image source={require('../../../assets/image/s78.png')} resizeMode='stretch' style={{ height: height / 5, width: width - 40, }} />
                            <View style={[style.box2, style.list, { backgroundColor: Colors.red, alignSelf: 'center', marginTop: -20 }]}>
                                <Text style={[style.r12, { color: Colors.secondary }]}>1 Day </Text>
                                <Text style={[style.r12, { color: Colors.secondary, marginLeft: 10 }]}>21 hour </Text>
                                <Text style={[style.r12, { color: Colors.secondary, marginLeft: 10 }]}>36 : 23</Text>
                            </View>
                        </View>

                        <Text style={[style.r16, { marginTop: 20 }]}>Today Challenge</Text>

                        <View style={{ marginTop: 15 }}>
                            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                                <View style={[style.box2, style.shadow, { margin: 5, width: width / 1.7, marginBottom: 15 }]}>
                                    <Image source={require('../../../assets/image/s79.png')} resizeMode='stretch' style={{ height: 24, width: 104, }} />
                                    <Text style={[style.r14, { marginTop: 10 }]}>We lax  pro team meet</Text>
                                    <Text style={[style.r12, { marginTop: 3, color: Colors.dis }]}>Win rate 92%</Text>
                                    <View style={[style.list, { marginTop: 5 }]}>
                                        <Icon name='notifications-outline' size={18} color={Colors.red} />
                                        <Text style={[style.r12, { color: Colors.red, marginLeft: 10 }]}>5:00 AM</Text>
                                    </View>
                                </View>
                                <View style={[style.box2, style.shadow, { margin: 5, width: width / 1.7, marginLeft: 10, marginBottom: 15 }]}>
                                    <Image source={require('../../../assets/image/s79.png')} resizeMode='stretch' style={{ height: 24, width: 104, }} />
                                    <Text style={[style.r14, { marginTop: 10 }]}>We lax  pro team meet</Text>
                                    <Text style={[style.r12, { marginTop: 3, color: Colors.dis }]}>Win rate 92%</Text>
                                    <View style={[style.list, { marginTop: 5 }]}>
                                        <Icon name='notifications-outline' size={18} color={Colors.red} />
                                        <Text style={[style.r12, { color: Colors.red, marginLeft: 10 }]}>5:00 AM</Text>
                                    </View>
                                </View>
                            </ScrollView>
                        </View>

                        <Text style={[style.r16, { marginTop: 10 }]}>Video challenger</Text>

                        <View style={{ marginTop: 15 }}>
                            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                                <View style={[style.box2, style.shadow, { margin: 5, width: width / 1.4, marginBottom: 20 }]}>
                                    <View style={[style.list]}>
                                        <Image source={require('../../../assets/image/s63.png')} resizeMode='stretch' style={{ height: 140, width: 96, }} />
                                        <View style={{ marginLeft: 10, flex: 1 }}>
                                            <Text style={[style.b14, { }]}>Event <Text style={{color:Colors.red}}>PubG</Text> mobile AZ</Text>
                                            <Text style={[style.m12, { marginTop: 5, color: Colors.dis }]}>Multiplayer Adventure Steam Tranplant</Text>
                                            <View style={[style.chip1,{backgroundColor:Colors.dis,marginTop:7}]}>
                                                <Text style={[style.r12,{color:Colors.secondary}]}>4:00 AM</Text>
                                            </View>
                                        </View>
                                    </View>
                                </View>
                                <View style={[style.box2, style.shadow, { margin: 5, width: width / 1.4, marginBottom: 20 ,marginLeft:10}]}>
                                    <View style={[style.list]}>
                                        <Image source={require('../../../assets/image/s80.png')} resizeMode='stretch' style={{ height: 140, width: 96, }} />
                                        <View style={{ marginLeft: 10, flex: 1 }}>
                                            <Text style={[style.b14, { }]}>Event <Text style={{color:Colors.red}}>PubG</Text> mobile AZ</Text>
                                            <Text style={[style.m12, { marginTop: 5, color: Colors.dis }]}>Multiplayer Adventure Steam Tranplant</Text>
                                            <View style={[style.chip1,{backgroundColor:Colors.dis,marginTop:7}]}>
                                                <Text style={[style.r12,{color:Colors.secondary}]}>4:00 AM</Text>
                                            </View>
                                        </View>
                                    </View>
                                </View>
                            </ScrollView>
                        </View>

                    </ScrollView>
                </View>
            </KeyboardAvoidingView>
        </SafeAreaView>
    )
}