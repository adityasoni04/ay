import { View, Dimensions, Text, SafeAreaView, Modal, TextInput, StatusBar, TouchableOpacity, Image, ScrollView, KeyboardAvoidingView, ImageBackground } from 'react-native'
import React, { useState, useContext } from 'react'
import style from '../../theme/style';
import { Colors } from '../../theme/color';
import { useNavigation } from '@react-navigation/native';
import { AppBar, HStack } from '@react-native-material/core';
import Icon from 'react-native-vector-icons/Ionicons';

const width = Dimensions.get('screen').width
const height = Dimensions.get('screen').height

export default function Following() {
    const navigation = useNavigation();
    return (
        <SafeAreaView style={[style.area,]}>
            <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : null} >
                <View style={[style.main, { marginTop: 10, }]}>

                    <AppBar
                        elevation={0}
                        color={Colors.bg}
                        centerTitle={true}
                        title={<Text style={[style.r12, {}]}>Following  </Text>}
                        leading={<TouchableOpacity onPress={() => navigation.navigate('Detail')}>
                            <Icon name='chevron-back' size={20} color={Colors.txt} />
                        </TouchableOpacity>}
                        trailing={<HStack>
                            <Icon name='ellipsis-vertical' size={20} color={Colors.txt} />
                        </HStack>}
                    />

                    <ScrollView showsVerticalScrollIndicator={false} style={{ marginTop: 15 }}>

                        <View style={[style.list, {}]}>
                            <Image source={require('../../../assets/image/s38.png')} resizeMode='stretch' style={{ height: 15, width: 15, }} />
                            <Text style={[style.r16, { marginLeft: 12, flex: 1 }]}>Your categories</Text>
                            <Text style={[style.r12, { color: Colors.pur }]}>See all </Text>
                        </View>

                        <View style={{ marginTop: 15 }}>
                            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                                <View style={[style.box2, style.shadow, { margin: 5, marginBottom: 12 }]}>
                                    <Image source={require('../../../assets/image/s41.png')} resizeMode='stretch' style={{ height: 133, width: 92, }} />
                                    <Text style={[style.r14, { marginTop: 12 }]}>Meatal Gunner </Text>
                                    <View style={[style.list, { marginTop: 5, justifyContent: 'center' }]}>
                                        <Icon name='eye-outline' size={15} color={Colors.dis} />
                                        <Text style={[style.r12, { color: Colors.dis, marginLeft: 3 }]}>258,67k</Text>
                                    </View>
                                </View>
                                <View style={[style.box2, style.shadow, { margin: 5, marginBottom: 12, marginLeft: 10 }]}>
                                    <Image source={require('../../../assets/image/s42.png')} resizeMode='stretch' style={{ height: 133, width: 92, }} />
                                    <Text style={[style.r14, { marginTop: 12 }]}>Noise Hunters</Text>
                                    <View style={[style.list, { marginTop: 5, justifyContent: 'center' }]}>
                                        <Icon name='eye-outline' size={15} color={Colors.dis} />
                                        <Text style={[style.r12, { color: Colors.dis, marginLeft: 3 }]}>258,67k</Text>
                                    </View>
                                </View>
                                <View style={[style.box2, style.shadow, { margin: 5, marginBottom: 12, marginLeft: 10 }]}>
                                    <Image source={require('../../../assets/image/s43.png')} resizeMode='stretch' style={{ height: 133, width: 92, }} />
                                    <Text style={[style.r14, { marginTop: 12 }]}>Burn Me Twice</Text>
                                    <View style={[style.list, { marginTop: 5, justifyContent: 'center' }]}>
                                        <Icon name='eye-outline' size={15} color={Colors.dis} />
                                        <Text style={[style.r12, { color: Colors.dis, marginLeft: 3 }]}>258,67k</Text>
                                    </View>
                                </View>
                            </ScrollView>
                        </View>

                        <View style={[style.list, { marginTop: 12 }]}>
                            <Image source={require('../../../assets/image/s38.png')} resizeMode='stretch' style={{ height: 15, width: 15, }} />
                            <Text style={[style.r16, { marginLeft: 12, flex: 1 }]}>Live channel</Text>
                            <Text style={[style.r12, { color: Colors.pur }]}>See all </Text>
                        </View>

                        <View style={{ marginTop: 15 }}>
                            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                                <View style={[style.shadow, style.box1, { margin: 5, marginBottom: 15 }]}>
                                    <ImageBackground source={require('../../../assets/image/s44.png')} resizeMode='stretch' style={{ height: height / 6, width: width / 1.6, padding: 15 }} >
                                        <View style={[style.icon1, { height: 20, backgroundColor: Colors.red }]}>
                                            <Text style={[style.r12, { color: Colors.secondary }]}>Live</Text>
                                        </View>
                                        <View style={[style.chip1, { position: 'absolute', bottom: 12, left: 12, backgroundColor: '#00000060' }]}>
                                            <Text style={[style.r12, { color: Colors.secondary }]}>66.7k views</Text>
                                        </View>
                                    </ImageBackground>
                                    <View style={[style.list, { marginTop: 15, alignItems: 'flex-start' }]}>
                                        <Image source={require('../../../assets/image/s45.png')} resizeMode='stretch' style={{ height: 40, width: 40, }} />
                                        <View style={{ marginLeft: 10, flex: 1 }}>
                                            <Text style={[style.r14]}>T1 vs DWG - LCK Spring</Text>
                                            <Text style={[style.r14, { color: Colors.dis }]}>LCK Korea</Text>
                                            <Text style={[style.r14, { color: Colors.dis }]}>League of legends</Text>
                                            <Text style={[style.r12, { color: Colors.dis, marginTop: 5 }]}>#Esport   #MOBA   #LCK</Text>
                                        </View>
                                        <Icon name='ellipsis-vertical' size={22} color={Colors.dis} />
                                    </View>
                                </View>
                                <View style={[style.shadow, style.box1, { margin: 5, marginLeft: 10, marginBottom: 15 }]}>
                                    <ImageBackground source={require('../../../assets/image/s46.png')} resizeMode='stretch' style={{ height: height / 6, width: width / 1.6, padding: 15 }} >
                                        <View style={[style.icon1, { height: 20, backgroundColor: Colors.red }]}>
                                            <Text style={[style.r12, { color: Colors.secondary }]}>Live</Text>
                                        </View>
                                        <View style={[style.chip1, { position: 'absolute', bottom: 12, left: 12, backgroundColor: '#00000060' }]}>
                                            <Text style={[style.r12, { color: Colors.secondary }]}>66.7k views</Text>
                                        </View>
                                    </ImageBackground>
                                    <View style={[style.list, { marginTop: 15, alignItems: 'flex-start' }]}>
                                        <Image source={require('../../../assets/image/s47.png')} resizeMode='stretch' style={{ height: 40, width: 40, }} />
                                        <View style={{ marginLeft: 10, flex: 1 }}>
                                            <Text style={[style.r14]}>T1 vs DWG - LCK Spring</Text>
                                            <Text style={[style.r14, { color: Colors.dis }]}>LCK Korea</Text>
                                            <Text style={[style.r14, { color: Colors.dis }]}>League of legends</Text>
                                            <Text style={[style.r12, { color: Colors.dis, marginTop: 5 }]}>#Esport   #MOBA   #LCK</Text>
                                        </View>
                                        <Icon name='ellipsis-vertical' size={22} color={Colors.dis} />
                                    </View>
                                </View>
                            </ScrollView>
                        </View>

                        <View style={[style.list, { marginTop: 12 }]}>
                            <Image source={require('../../../assets/image/s38.png')} resizeMode='stretch' style={{ height: 15, width: 15, }} />
                            <Text style={[style.r16, { marginLeft: 12, flex: 1 }]}>Latest videos</Text>
                            <Text style={[style.r12, { color: Colors.pur }]}>See all </Text>
                        </View>

                        <View style={[style.list, { marginTop: 15 ,marginBottom:20}]}>
                            <ImageBackground source={require('../../../assets/image/s48.png')} resizeMode='stretch' style={{ height: 76, width: 80, }} >
                                <View style={[style.chip1,{height:21,width:36,backgroundColor:'#00000060',margin:10}]}>
                                    <Text style={[style.r12,{color:Colors.secondary}]}>6:33</Text>
                                </View>
                            </ImageBackground>
                            <View style={{marginLeft:10,flex:1}}>
                                <Text style={[style.r16]}>T1 vs DWG</Text>
                                <Text style={[style.r14,{color:Colors.dis}]}>LCK Korea</Text>
                                <Text style={[style.r14,{color:Colors.dis}]}>25k views - 20 Feb</Text>
                            </View>
                        </View>

                    </ScrollView>
                </View>
            </KeyboardAvoidingView>
        </SafeAreaView>
    )
}