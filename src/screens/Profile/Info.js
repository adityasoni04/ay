import { View, Text, ImageBackground, Modal, Dimensions, KeyboardAvoidingView, ScrollView, SafeAreaView, Image, TouchableOpacity, TextInput } from 'react-native'
import React, { useContext, useState } from 'react'
import { useNavigation } from '@react-navigation/native';
import style from '../../theme/style';
import { Colors } from '../../theme/color';
import { AppBar } from '@react-native-material/core';
import Icon from 'react-native-vector-icons/Ionicons';

const height = Dimensions.get('screen').height
const width = Dimensions.get('screen').width

export default function Info() {
    const navigation = useNavigation();
    return (
        <SafeAreaView style={[style.area, { backgroundColor: Colors.bg }]}>
            <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : null}>
                <View style={[style.main, { backgroundColor: Colors.bg, marginTop: Platform.OS === 'ios' ? 10 : 0 }]}>

                    <AppBar
                        color={Colors.bg}
                        elevation={0}
                        centerTitle={true}
                        title='Information'
                        titleStyle={[style.b12, {}]}
                        leading={<TouchableOpacity onPress={() => navigation.navigate('MyTabs')} >
                            <Icon name='chevron-back' size={22} color={Colors.txt} />
                        </TouchableOpacity>}
                        trailing={<TouchableOpacity >
                            <Icon name='ellipsis-vertical' size={20} color={Colors.txt} />
                        </TouchableOpacity>}
                    />

                    <ScrollView showsVerticalScrollIndicator={false} style={{ marginTop: 10, }}>

                        <TouchableOpacity onPress={() => navigation.navigate('Reward')} style={[style.box, {}]}>
                            <View style={[style.list, {}]}>
                                <Image source={require('../../../assets/image/a19.png')} resizeMode='stretch' style={{ height: 40, width: 40 }}></Image>
                                <Text style={[style.b16, { flex: 1, marginLeft: 12 }]}>Level 11</Text>
                                <Text style={[style.apptitle, { color: Colors.red }]}>34/50</Text>
                            </View>
                            <View style={{ height: 6, width: width / 1.25, borderRadius: 4, backgroundColor: Colors.bord, marginTop: 10 }}>
                                <View style={{ height: 6, backgroundColor: Colors.primary, borderRadius: 4, width: width / 2 }}></View>
                            </View>
                            <Text style={[style.m14, { color: Colors.dis, marginTop: 12 }]}>To skip levels need to spend $ 50.</Text>
                        </TouchableOpacity>

                        <Text style={[style.b16, { marginTop: 20 }]}>Case Game </Text>

                        <View style={{ marginTop: 15 }}>
                            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                                <View style={{ flex: 1, width: 56, backgroundColor: Colors.primary, alignItems: 'center', justifyContent: 'center', borderRadius: 16, margin: 5 }}>
                                    <Icon name='add-circle-outline' size={20} color={Colors.bg}></Icon>
                                </View>
                                <View style={[style.box1, style.shadow, { margin: 5, shadowColor: Colors.dis, backgroundColor: Colors.bg, marginHorizontal: 10 }]}>
                                    <Image source={require('../../../assets/image/a20.png')} resizeMode='stretch' style={{ height: 140, width: 168 }}></Image>
                                    <View style={[style.list1, { marginTop: 15 }]}>
                                        <Text style={[style.b16]}>GTA 5 city</Text>
                                        <Icon name='ellipsis-horizontal' size={16} color={Colors.txt} />
                                    </View>
                                    <Text style={[style.m12, { color: Colors.dis, marginTop: 2 }]}>50 / 60 route  </Text>
                                </View>
                                <View style={[style.box1, style.shadow, { margin: 5, shadowColor: Colors.dis, backgroundColor: Colors.bg }]}>
                                    <Image source={require('../../../assets/image/a20.png')} resizeMode='stretch' style={{ height: 140, width: 168 }}></Image>
                                    <View style={[style.list1, { marginTop: 15 }]}>
                                        <Text style={[style.b16]}>GTA 5 city</Text>
                                        <Icon name='ellipsis-horizontal' size={16} color={Colors.txt} />
                                    </View>
                                    <Text style={[style.m12, { color: Colors.dis, marginTop: 2 }]}>50 / 60 route  </Text>
                                </View>
                            </ScrollView>
                        </View>

                        <View style={{marginTop:20,marginBottom:20}}>
                            <Image source={require('../../../assets/image/a21.png')} resizeMode='stretch' style={{ height: height/4, width: width-40 }}></Image>
                        </View>

                    </ScrollView>
                </View>
            </KeyboardAvoidingView>
        </SafeAreaView>
    )
}