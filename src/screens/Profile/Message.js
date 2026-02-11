import { View, Text, ImageBackground, Modal, Dimensions, KeyboardAvoidingView, ScrollView, SafeAreaView, Image, TouchableOpacity, TextInput } from 'react-native'
import React, { useContext, useState } from 'react'
import { useNavigation } from '@react-navigation/native';
import style from '../../theme/style';
import { Colors } from '../../theme/color';
import { AppBar } from '@react-native-material/core';
import Icon from 'react-native-vector-icons/Ionicons';

const height = Dimensions.get('screen').height
const width = Dimensions.get('screen').width

export default function Message() {
    const navigation = useNavigation();
    return (
        <SafeAreaView style={[style.area, { backgroundColor: Colors.bg }]}>
            <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : null}>
                <View style={[style.main, { backgroundColor: Colors.bg, marginTop: Platform.OS === 'ios' ? 10 : 0 }]}>

                    <AppBar
                        color={Colors.bg}
                        elevation={0}
                        centerTitle={true}
                        title='Messager'
                        titleStyle={[style.b12, {}]}
                        leading={<TouchableOpacity onPress={() => navigation.navigate('MyTabs')} >
                            <Icon name='chevron-back' size={22} color={Colors.txt} />
                        </TouchableOpacity>}
                        trailing={<View style={[style.list]}>
                            <Icon name='search' size={20} color={Colors.txt} style={{ marginRight: 10 }} />
                            <Icon name='ellipsis-vertical' size={20} color={Colors.txt} />
                        </View>}
                    />

                    <ScrollView showsVerticalScrollIndicator={false} style={{ marginTop: 10, }}>

                        <View>
                            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                                <Image source={require('../../../assets/image/a47.png')} resizeMode='stretch' style={{ height: 48, width: 48 }}></Image>
                                <Image source={require('../../../assets/image/a29.png')} resizeMode='stretch' style={{ height: 48, width: 48, marginLeft: 15 }}></Image>
                                <Image source={require('../../../assets/image/a40.png')} resizeMode='stretch' style={{ height: 48, width: 48, marginLeft: 15 }}></Image>
                                <Image source={require('../../../assets/image/a41.png')} resizeMode='stretch' style={{ height: 48, width: 48, marginLeft: 15 }}></Image>
                                <Image source={require('../../../assets/image/a42.png')} resizeMode='stretch' style={{ height: 48, width: 48, marginLeft: 15 }}></Image>
                                <Image source={require('../../../assets/image/a43.png')} resizeMode='stretch' style={{ height: 48, width: 48, marginLeft: 15 }}></Image>
                            </ScrollView>
                        </View>

                        <View style={[style.list1, { marginTop: 40 }]}>
                            <View style={[style.list, {}]}>
                                <Icon name='flame-outline' size={18} color={Colors.txt}></Icon>
                                <Text style={[style.b14, { marginLeft: 10 }]}>Direct Chats</Text>
                            </View>
                            <Text style={[style.b12, { color: Colors.pur }]}>See all</Text>
                        </View>

                        <View style={[style.list, style.box1, style.shadow, { backgroundColor: Colors.bg, shadowColor: Colors.dis, margin: 5, marginTop: 20, paddingHorizontal: 20 }]}>
                            <Image source={require('../../../assets/image/a44.png')} resizeMode='stretch' style={{ height: 48, width: 48 }}></Image>
                            <View style={{ flex: 1, marginLeft: 15 }}>
                                <View style={[style.list1, {}]}>
                                    <Text style={[style.b14]}>Klavdia Dedova</Text>
                                    <Text style={[style.r12, { color: Colors.dis, }]}>12 hour ago </Text>
                                </View>
                                <View style={[style.list1, { marginTop: 5 ,alignItems:'flex-end'}]}>
                                    <Text style={[style.m12, { flex: 1, color: Colors.dis, lineHeight: 18 }]}>Haha, I beat you Jason! let’s see who wins this time ;)</Text>
                                    <View style={{ height: 16, width: 16, borderRadius: 8, backgroundColor: Colors.red, alignItems: 'center', justifyContent: 'center', marginLeft: 10 }}>
                                        <Text style={[style.b10, { color: Colors.bg, fontSize: 8 }]}>1</Text>
                                    </View>
                                </View>
                            </View>
                        </View>

                        <View style={[style.list, style.box1, style.shadow, { backgroundColor: Colors.bg, shadowColor: Colors.dis, margin: 5, marginTop: 20, paddingHorizontal: 20 }]}>
                            <Image source={require('../../../assets/image/a45.png')} resizeMode='stretch' style={{ height: 48, width: 48 }}></Image>
                            <View style={{ flex: 1, marginLeft: 15 }}>
                                <View style={[style.list1, {}]}>
                                    <Text style={[style.b14]}>Olivia Evans</Text>
                                    <Text style={[style.r12, { color: Colors.dis, }]}>12 hour ago </Text>
                                </View>
                                <View style={[style.list1, { marginTop: 5 ,alignItems:'flex-end'}]}>
                                    <Text style={[style.m12, { flex: 1, color: Colors.dis, lineHeight: 18 }]}>Cras quis nulla commodo, aliquam lectus sed, blandit.</Text>
                                    <View style={{ height: 16, width: 16, borderRadius: 8, backgroundColor: Colors.red, alignItems: 'center', justifyContent: 'center', marginLeft: 10 }}>
                                        <Text style={[style.b10, { color: Colors.bg, fontSize: 8 }]}>1</Text>
                                    </View>
                                </View>
                            </View>
                        </View>

                        <View style={[style.list, style.box1, style.shadow, { backgroundColor: Colors.bg, shadowColor: Colors.dis, margin: 5, marginTop: 20, paddingHorizontal: 20 }]}>
                            <Image source={require('../../../assets/image/a46.png')} resizeMode='stretch' style={{ height: 48, width: 48 }}></Image>
                            <View style={{ flex: 1, marginLeft: 15 }}>
                                <View style={[style.list1, {}]}>
                                    <Text style={[style.b14]}>Olivia Evans</Text>
                                    <Text style={[style.r12, { color: Colors.dis, }]}>12 hour ago </Text>
                                </View>
                                <View style={[style.list1, { marginTop: 5 ,alignItems:'flex-end'}]}>
                                    <Text style={[style.m12, { flex: 1, color: Colors.dis, lineHeight: 18 }]}>Fusce vehicula dolor arcu, sit amet blandit dolor moll.</Text>
                                    <Icon name='checkmark-circle-outline' size={16} color={Colors.dis}></Icon>
                                </View>
                            </View>
                        </View>

                        <View style={[style.list1, { marginTop: 40 }]}>
                            <View style={[style.list, {}]}>
                                <Icon name='flame-outline' size={18} color={Colors.txt}></Icon>
                                <Text style={[style.b14, { marginLeft: 10 }]}>Direct Chats</Text>
                            </View>
                            <Text style={[style.b12, { color: Colors.pur }]}>See all</Text>
                        </View>

                        <View style={{}}>
                            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                                <View style={[style.list, style.box1, style.shadow, { backgroundColor: Colors.bg, shadowColor: Colors.dis, margin: 5, marginVertical:20, paddingHorizontal: 20, width: width / 1.4 ,alignItems:'flex-start'}]}>
                                    <Image source={require('../../../assets/image/a46.png')} resizeMode='stretch' style={{ height: 48, width: 48 }}></Image>
                                    <View style={{ flex: 1, marginLeft: 15 }}>
                                        <Text style={[style.b14]}>Olivia Evans</Text>
                                        <Text style={[style.m12, { flex: 1, color: Colors.dis, lineHeight: 18, marginTop: 2 }]}>Fusce vehicula dolor arcu, sit amet blandit dolor moll.</Text>
                                        <View style={[style.list1, { marginTop: 5 }]}>
                                            <Text style={[style.m12, { color: Colors.dis }]}>12 minute</Text>
                                            <Icon name='checkmark-circle-outline' size={16} color={Colors.dis}></Icon>
                                        </View>
                                    </View>
                                </View>
                                <View style={[style.list, style.box1, style.shadow, { backgroundColor: Colors.bg, shadowColor: Colors.dis, margin: 5,  marginVertical:20, paddingHorizontal: 20, width: width / 1.4, marginLeft: 15 ,alignItems:'flex-start'}]}>
                                    <Image source={require('../../../assets/image/a46.png')} resizeMode='stretch' style={{ height: 48, width: 48 }}></Image>
                                    <View style={{ flex: 1, marginLeft: 15 }}>
                                        <Text style={[style.b14]}>Olivia Evans</Text>
                                        <Text style={[style.m12, { flex: 1, color: Colors.dis, lineHeight: 18, marginTop: 2 }]}>Fusce vehicula dolor arcu, sit amet blandit dolor moll.</Text>
                                        <View style={[style.list1, { marginTop: 5 }]}>
                                            <Text style={[style.m12, { color: Colors.dis }]}>12 minute</Text>
                                            <Icon name='checkmark-circle-outline' size={16} color={Colors.dis}></Icon>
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