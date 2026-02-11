import { View, Text, ImageBackground, Modal, Dimensions, KeyboardAvoidingView, ScrollView, SafeAreaView, Image, TouchableOpacity, TextInput } from 'react-native'
import React, { useContext, useState } from 'react'
import { useNavigation } from '@react-navigation/native';
import style from '../../theme/style';
import { Colors } from '../../theme/color';
import { AppBar } from '@react-native-material/core';
import Icon from 'react-native-vector-icons/Ionicons';

const height = Dimensions.get('screen').height
const width = Dimensions.get('screen').width

export default function LeaderB() {
    const navigation = useNavigation();
    return (
        <SafeAreaView style={[style.area, { backgroundColor: Colors.bg }]}>
            <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : null}>

                <ImageBackground source={require('../../../assets/image/a85.png')} resizeMode='stretch' style={{ height: 270, width: width, marginTop: -30 }}>

                    <AppBar
                        elevation={0}
                        centerTitle={true}
                        style={{ backgroundColor: 'transparent' ,marginTop:30,marginHorizontal:15}}
                        leading={<TouchableOpacity onPress={() => navigation.navigate('Team')} >
                            <Icon name='chevron-back' size={22} color={Colors.bg} />
                        </TouchableOpacity>}
                        trailing={<TouchableOpacity >
                            <Icon name='ellipsis-vertical' size={20} color={Colors.bg} />
                        </TouchableOpacity>}
                    />
                </ImageBackground>

                <View>
                    <Image source={require('../../../assets/image/a86.png')} resizeMode='stretch' style={{ height: 120, width: 120, alignSelf: 'center', marginTop: -60 }}></Image>
                    <View style={{ position: 'absolute', alignSelf: 'center', bottom: 7, }}>
                        <View style={{ height: 32, width: 32, backgroundColor: Colors.primary, borderRadius: 16, alignItems: 'center', justifyContent: 'center', marginLeft: 72 }}>
                            <Text style={[style.b12, { color: Colors.bg }]}>1</Text>
                        </View>
                    </View>
                </View>

                <View style={[style.list, { marginTop: 5, justifyContent: 'center' }]}>
                    <Image source={require('../../../assets/image/a87.png')} resizeMode='stretch' style={{ height: 40, width: 40 }}></Image>
                    <Text style={[style.apptitle, { marginLeft: 5 }]}>Caleb Johns</Text>
                </View>
                <Text style={[style.m14, { color: Colors.dis, textAlign: 'center', marginTop: 3 }]}>Points : 20,805,389</Text>

                <View style={[style.main, { backgroundColor: Colors.bg, marginTop: Platform.OS === 'ios' ? 10 : 0 }]}>

                    <ScrollView showsVerticalScrollIndicator={false} style={{ marginTop: 20, }}>

                        <View style={[style.list, {marginTop:10}]}>
                            <View style={{ flex: 1, alignItems: 'center' }}>
                                <View>
                                    <Image source={require('../../../assets/image/a88.png')} resizeMode='stretch' style={{ height: 80, width: 80, }}></Image>
                                    <View style={{ position: 'absolute', alignSelf: 'center', bottom: 5, }}>
                                        <View style={{ height: 24, width: 24, backgroundColor: Colors.dis, borderRadius: 12, alignItems: 'center', justifyContent: 'center', marginLeft: 55 }}>
                                            <Text style={[style.b12, { color: Colors.bg }]}>2</Text>
                                        </View>
                                    </View>
                                </View>
                                <Text style={[style.b14,{marginTop:7}]}>Jane Gibson</Text>
                                <Text style={[style.r12,{color:Colors.dis,marginTop:2}]}>1,498,035</Text>
                            </View>

                            <View style={{ flex: 1, alignItems: 'center' }}>
                                <View>
                                    <Image source={require('../../../assets/image/a89.png')} resizeMode='stretch' style={{ height: 80, width: 80, }}></Image>
                                    <View style={{ position: 'absolute', alignSelf: 'center', bottom: 5, }}>
                                        <View style={{ height: 24, width: 24, backgroundColor: Colors.dis, borderRadius: 12, alignItems: 'center', justifyContent: 'center', marginLeft: 55 }}>
                                            <Text style={[style.b12, { color: Colors.bg }]}>3</Text>
                                        </View>
                                    </View>
                                </View>
                                <Text style={[style.b14,{marginTop:7}]}>Chioke</Text>
                                <Text style={[style.r12,{color:Colors.dis,marginTop:2}]}>1,498,035</Text>
                            </View>

                            <View style={{ flex: 1, alignItems: 'center' }}>
                                <View>
                                    <Image source={require('../../../assets/image/a90.png')} resizeMode='stretch' style={{ height: 80, width: 80, }}></Image>
                                    <View style={{ position: 'absolute', alignSelf: 'center', bottom: 5, }}>
                                        <View style={{ height: 24, width: 24, backgroundColor: Colors.dis, borderRadius: 12, alignItems: 'center', justifyContent: 'center', marginLeft: 55 }}>
                                            <Text style={[style.b12, { color: Colors.bg }]}>4</Text>
                                        </View>
                                    </View>
                                </View>
                                <Text style={[style.b14,{marginTop:7}]}>Tamaki </Text>
                                <Text style={[style.r12,{color:Colors.dis,marginTop:2}]}>1,498,035</Text>
                            </View>
                        </View>


                        <View style={[style.list, {marginTop:30}]}>
                            <View style={{ flex: 1, alignItems: 'center' }}>
                                <View>
                                    <Image source={require('../../../assets/image/a91.png')} resizeMode='stretch' style={{ height: 80, width: 80, }}></Image>
                                    <View style={{ position: 'absolute', alignSelf: 'center', bottom: 5, }}>
                                        <View style={{ height: 24, width: 24, backgroundColor: Colors.dis, borderRadius: 12, alignItems: 'center', justifyContent: 'center', marginLeft: 55 }}>
                                            <Text style={[style.b12, { color: Colors.bg }]}>5</Text>
                                        </View>
                                    </View>
                                </View>
                                <Text style={[style.b14,{marginTop:7}]}>Amolika</Text>
                                <Text style={[style.r12,{color:Colors.dis,marginTop:2}]}>1,498,035</Text>
                            </View>

                            <View style={{ flex: 1, alignItems: 'center' }}>
                                <View>
                                    <Image source={require('../../../assets/image/a92.png')} resizeMode='stretch' style={{ height: 80, width: 80, }}></Image>
                                    <View style={{ position: 'absolute', alignSelf: 'center', bottom: 5, }}>
                                        <View style={{ height: 24, width: 24, backgroundColor: Colors.dis, borderRadius: 12, alignItems: 'center', justifyContent: 'center', marginLeft: 55 }}>
                                            <Text style={[style.b12, { color: Colors.bg }]}>6</Text>
                                        </View>
                                    </View>
                                </View>
                                <Text style={[style.b14,{marginTop:7}]}>Jurriaan</Text>
                                <Text style={[style.r12,{color:Colors.dis,marginTop:2}]}>1,498,035</Text>
                            </View>

                            <View style={{ flex: 1, alignItems: 'center' }}>
                                <View>
                                    <Image source={require('../../../assets/image/a93.png')} resizeMode='stretch' style={{ height: 80, width: 80, }}></Image>
                                    <View style={{ position: 'absolute', alignSelf: 'center', bottom: 5, }}>
                                        <View style={{ height: 24, width: 24, backgroundColor: Colors.dis, borderRadius: 12, alignItems: 'center', justifyContent: 'center', marginLeft: 55 }}>
                                            <Text style={[style.b12, { color: Colors.bg }]}>7</Text>
                                        </View>
                                    </View>
                                </View>
                                <Text style={[style.b14,{marginTop:7}]}>Wim Willems</Text>
                                <Text style={[style.r12,{color:Colors.dis,marginTop:2}]}>1,498,035</Text>
                            </View>
                        </View>

                        <View style={{alignItems:'center',marginTop:30,marginBottom:20}}>
                            <View style={[style.list,{width:160,backgroundColor:'#8F92A140',height:44,alignItems:'center',borderRadius:8}]}>
                                <View style={{height:44,width:81,backgroundColor:Colors.primary,borderRadius:8,justifyContent:'center',}}>
                                    <Text style={[style.b12,{color:Colors.bg,textAlign:'center'}]}>Friend</Text>
                                </View>
                                <Text style={[style.b12,{color:Colors.dis,textAlign:'center',flex:1}]}>Global</Text>
                            </View>
                        </View>


                    </ScrollView>
                </View>
            </KeyboardAvoidingView>
        </SafeAreaView>
    )
}