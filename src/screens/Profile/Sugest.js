import { View, Text, ImageBackground, Modal, Dimensions, KeyboardAvoidingView, ScrollView, SafeAreaView, Image, TouchableOpacity, TextInput } from 'react-native'
import React, { useContext, useState } from 'react'
import { useNavigation } from '@react-navigation/native';
import style from '../../theme/style';
import { Colors } from '../../theme/color';
import { AppBar } from '@react-native-material/core';
import Icon from 'react-native-vector-icons/Ionicons';

const height = Dimensions.get('screen').height
const width = Dimensions.get('screen').width

export default function Sugest() {
    const navigation = useNavigation();
    return (
        <SafeAreaView style={[style.area, { backgroundColor: Colors.bg }]}>
            <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : null}>
                <View style={[style.main, { backgroundColor: Colors.bg, marginTop: Platform.OS === 'ios' ? 10 : 0 }]}>

                    <View style={[style.list,{marginTop:15}]}>
                        <TouchableOpacity onPress={()=>navigation.navigate('Search')}>
                            <Icon name='chevron-back' size={22} color={Colors.txt} />
                        </TouchableOpacity>
                        <View style={[style.inputContainer, { marginTop: 8, flex:1,marginLeft:15}]}>
                        <Icon name='scan-outline' size={18} color={Colors.txt}></Icon>
                            <TextInput placeholder='search'
                                selectionColor={Colors.primary}
                                placeholderTextColor={Colors.dis}
                                style={[style.r14, { flex: 1, marginLeft:10}]}
                            />
                            <Icon name='close-circle-outline' size={18} color={Colors.txt}></Icon>
                        </View>
                    </View>

                    <ScrollView showsVerticalScrollIndicator={false} style={{ marginTop: 15, }}>

                        <View style={[style.list,{marginTop:20}]}>
                            <Image source={require('../../../assets/image/a24.png')} resizeMode='stretch' style={{height:72,width:72}}></Image>
                            <View style={{flex:1,marginLeft:15}}>
                                <Text style={[style.b14]}>Pro Game: Fail Flat </Text>
                                <View style={[style.list,{marginVertical:2}]}>
                                    <Icon name='star' size={12} color={Colors.dis}></Icon>
                                    <Text style={[style.m12,{color:Colors.dis,marginLeft:2}]}>8.6 </Text>
                                </View>
                                <Text style={[style.m12,{color:Colors.dis,}]}>Multiplayer Adventure Steam Tranplant</Text>
                            </View>
                            <View style={[style.follow,{backgroundColor:Colors.purl}]}>
                                <Text style={[style.b12,{color:Colors.pur}]}>+ Follow</Text>
                            </View>
                        </View>

                        <View style={[style.list,{marginTop:20}]}>
                            <View style={[style.chip,{backgroundColor:Colors.dis}]}>
                                <Text style={[style.b12,{color:Colors.bg}]}>Video</Text>
                            </View>
                            <View style={[style.chip,{backgroundColor:Colors.dis,marginLeft:12}]}>
                                <Text style={[style.b12,{color:Colors.bg}]}>Forums</Text>
                            </View>
                            <View style={[style.chip,{backgroundColor:Colors.dis,marginLeft:12}]}>
                                <Text style={[style.b12,{color:Colors.bg}]}>Official</Text>
                            </View>
                            <View style={[style.chip,{backgroundColor:Colors.dis,marginLeft:12}]}>
                                <Text style={[style.b12,{color:Colors.bg}]}>Video</Text>
                            </View>
                        </View>

                        <View style={[style.list,{marginTop:40}]}>
                            <Icon name='search' size={20} color={Colors.dis}></Icon>
                            <Text style={[style.m14,{marginLeft:15,flex:1,color:Colors.dis}]}>Muse Dash </Text>
                        </View>

                        <View style={[style.divider,{}]}></View>

                        <View style={[style.list,{marginTop:5}]}>
                            <Icon name='search' size={20} color={Colors.dis}></Icon>
                            <Text style={[style.m14,{marginLeft:15,flex:1,color:Colors.dis}]}>Juicy Reamlm </Text>
                        </View>

                        <View style={[style.divider,{}]}></View>

                        <View style={[style.list,{marginTop:5}]}>
                            <Icon name='search' size={20} color={Colors.dis}></Icon>
                            <Text style={[style.m14,{marginLeft:15,flex:1,color:Colors.dis}]}>Red dead redemption 2 online</Text>
                        </View>

                        <View style={[style.divider,{}]}></View>

                        <View style={[style.list,{marginTop:5}]}>
                            <Icon name='search' size={20} color={Colors.dis}></Icon>
                            <Text style={[style.m14,{marginLeft:15,flex:1,color:Colors.dis}]}>Call of Duty: Mobile</Text>
                        </View>

                        <View style={[style.divider,{}]}></View>

                        <View style={[style.list,{marginTop:5}]}>
                            <Icon name='search' size={20} color={Colors.dis}></Icon>
                            <Text style={[style.m14,{marginLeft:15,flex:1,color:Colors.dis}]}>Rocket league giveaway</Text>
                        </View>

                        <View style={[style.divider,{}]}></View>

                    </ScrollView>
                </View>
            </KeyboardAvoidingView>
        </SafeAreaView>
    )
}