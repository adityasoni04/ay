import { View, Text, ImageBackground, Modal, Dimensions, KeyboardAvoidingView, ScrollView, SafeAreaView, Image, TouchableOpacity, TextInput } from 'react-native'
import React, { useContext, useState } from 'react'
import { useNavigation } from '@react-navigation/native';
import style from '../../theme/style';
import { Colors } from '../../theme/color';
import { AppBar } from '@react-native-material/core';
import Icon from 'react-native-vector-icons/Ionicons';

const height = Dimensions.get('screen').height
const width = Dimensions.get('screen').width

export default function Tag() {
    const navigation = useNavigation();
    return (
        <SafeAreaView style={[style.area, { backgroundColor: Colors.bg }]}>
            <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : null}>
                <View style={[style.main, { backgroundColor: Colors.bg, marginTop: Platform.OS === 'ios' ? 10 : 0 }]}>

                    <AppBar
                        color={Colors.bg}
                        elevation={0}
                        centerTitle={true}
                        title='Tag'
                        titleStyle={[style.b12, {}]}
                        leading={<TouchableOpacity onPress={() => navigation.navigate('Search')} >
                            <Icon name='chevron-back' size={22} color={Colors.txt} />
                        </TouchableOpacity>}
                        trailing={<TouchableOpacity >
                            <Icon name='ellipsis-vertical' size={20} color={Colors.txt} />
                        </TouchableOpacity>}
                    />

                    <ScrollView showsVerticalScrollIndicator={false} style={{ marginTop: 10, }}>

                        <View style={[style.list, {}]}>
                            <Icon name='pricetag-outline' size={18} color={Colors.txt}></Icon>
                            <Text style={[style.b16, { marginLeft: 15 }]}>Tags common </Text>
                        </View>

                        <View style={[style.list, { marginTop: 20 }]}>
                            <Image source={require('../../../assets/image/a4.png')} resizeMode='stretch' style={{ height: 80, flex: 1 }}></Image>
                            <Image source={require('../../../assets/image/a5.png')} resizeMode='stretch' style={{ height: 80, flex: 1, marginLeft: 20 }}></Image>
                        </View>

                        <View style={[style.list, { marginTop: 20 }]}>
                            <Image source={require('../../../assets/image/a6.png')} resizeMode='stretch' style={{ height: 80, flex: 1 }}></Image>
                            <Image source={require('../../../assets/image/a7.png')} resizeMode='stretch' style={{ height: 80, flex: 1, marginLeft: 20 }}></Image>
                        </View>

                        <View style={[style.list, { marginTop: 20 }]}>
                            <Image source={require('../../../assets/image/a8.png')} resizeMode='stretch' style={{ height: 80, flex: 1 }}></Image>
                            <Image source={require('../../../assets/image/a9.png')} resizeMode='stretch' style={{ height: 80, flex: 1, marginLeft: 20 }}></Image>
                        </View>

                        <View style={[style.list, { marginTop: 20 }]}>
                            <Image source={require('../../../assets/image/a10.png')} resizeMode='stretch' style={{ height: 80, flex: 1 }}></Image>
                            <Image source={require('../../../assets/image/a11.png')} resizeMode='stretch' style={{ height: 80, flex: 1, marginLeft: 20 }}></Image>
                        </View>

                        <View style={[style.list, {marginTop:30}]}>
                            <Icon name='pricetag-outline' size={18} color={Colors.txt}></Icon>
                            <Text style={[style.b16, { marginLeft: 15 }]}>More Tags</Text>
                        </View>

                        <View style={[style.list,{marginTop:15}]}>
                            <View style={[style.chip,{flex:0.9}]}>
                                <Text style={[style.r14,{color:Colors.dis}]}>God of war</Text>
                            </View>
                            <View style={[style.chip,{flex:0.9,marginHorizontal:12}]}>
                                <Text style={[style.r14,{color:Colors.dis}]}>Platformer</Text>
                            </View>
                            <View style={[style.chip,{}]}>
                                <Text style={[style.r14,{color:Colors.dis}]}>Open World</Text>
                            </View>
                        </View>

                        <View style={[style.list,{marginTop:15}]}>
                            <View style={[style.chip,{flex:0.9}]}>
                                <Text style={[style.r14,{color:Colors.dis}]}>Ruins Seekers</Text>
                            </View>
                            <View style={[style.chip,{marginHorizontal:12}]}>
                                <Text style={[style.r14,{color:Colors.dis}]}>Fly punch Boom!</Text>
                            </View>
                            <View style={[style.chip,{flex:0.6}]}>
                                <Text style={[style.r14,{color:Colors.dis}]}>Creative</Text>
                            </View>
                        </View>

                        <View style={[style.list,{marginTop:15}]}>
                            <View style={[style.chip,{}]}>
                                <Text style={[style.r14,{color:Colors.dis}]}>Compilation</Text>
                            </View>
                            <View style={[style.chip,{marginHorizontal:12,}]}>
                                <Text style={[style.r14,{color:Colors.dis}]}>Autobattler</Text>
                            </View>
                            <View style={{flex:0.9}}></View>
                        </View>

                    </ScrollView>
                </View>
            </KeyboardAvoidingView>
        </SafeAreaView>
    )
}