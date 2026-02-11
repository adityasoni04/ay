import { View, Text, ImageBackground, Modal, Dimensions, KeyboardAvoidingView, ScrollView, SafeAreaView, Image, TouchableOpacity, TextInput } from 'react-native'
import React, { useContext, useState } from 'react'
import { useNavigation } from '@react-navigation/native';
import style from '../../theme/style';
import { Colors } from '../../theme/color';
import { AppBar } from '@react-native-material/core';
import Icon from 'react-native-vector-icons/Ionicons';

const height = Dimensions.get('screen').height
const width = Dimensions.get('screen').width

export default function Favourite() {
    const navigation = useNavigation();
    return (
        <SafeAreaView style={[style.area, { backgroundColor: Colors.bg }]}>
            <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : null}>
                <View style={[style.main, { backgroundColor: Colors.bg, marginTop: Platform.OS === 'ios' ? 10 : 0 }]}>

                    <AppBar
                        color={Colors.bg}
                        elevation={0}
                        centerTitle={true}
                        title='Favourites'
                        titleStyle={[style.b12, {}]}
                        leading={<TouchableOpacity onPress={() => navigation.navigate('MyTabs')} >
                            <Icon name='chevron-back' size={22} color={Colors.txt} />
                        </TouchableOpacity>}
                        trailing={<View style={[style.list]}>
                            <TouchableOpacity onPress={()=>navigation.navigate('Search')}>
                                <Icon name='search' size={20} color={Colors.txt} style={{ marginRight: 10 }} />
                            </TouchableOpacity>
                            <Icon name='ellipsis-vertical' size={20} color={Colors.txt} />
                        </View>}
                    />

                    <ScrollView showsVerticalScrollIndicator={false} style={{ marginTop: 10, }}>

                        <View style={[style.list1, {}]}>
                            <Text style={[style.b14]}>Games</Text>
                            <Text style={[style.b12, { color: Colors.pur }]}>See all</Text>
                        </View>

                        <View style={{ marginTop: 15 }}>
                            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                                <View style={[style.box1, style.shadow, { backgroundColor: Colors.bg, shadowColor: Colors.dis, margin: 5, marginBottom: 20, width: 138 }]}>
                                    <Image source={require('../../../assets/image/a58.png')} resizeMode='stretch' style={{ height: 144, width: 108 }}></Image>
                                    <Text style={[style.b12, { textAlign: 'center', marginTop: 10 }]}>Grand Theft Auto V</Text>
                                    <View style={[style.list, { justifyContent: 'center', marginTop: 5 }]}>
                                        <Image source={require('../../../assets/image/a63.png')} resizeMode='stretch' style={{ height: 24, width: 24 }}></Image>
                                        <Text style={[style.m12, { color: Colors.dis, marginLeft: 3 }]}>8.6 </Text>
                                    </View>
                                </View>
                                <View style={[style.box1, style.shadow, { backgroundColor: Colors.bg, shadowColor: Colors.dis, margin: 5, marginBottom: 20, width: 138, marginHorizontal: 15 }]}>
                                    <Image source={require('../../../assets/image/a59.png')} resizeMode='stretch' style={{ height: 144, width: 108 }}></Image>
                                    <Text style={[style.b12, { textAlign: 'center', marginTop: 10 }]}>Call of Duty Black OPS 3</Text>
                                    <View style={[style.list, { justifyContent: 'center', marginTop: 5 }]}>
                                        <Image source={require('../../../assets/image/a63.png')} resizeMode='stretch' style={{ height: 24, width: 24 }}></Image>
                                        <Text style={[style.m12, { color: Colors.dis, marginLeft: 3 }]}>8.6 </Text>
                                    </View>
                                </View>
                                <View style={[style.box1, style.shadow, { backgroundColor: Colors.bg, shadowColor: Colors.dis, margin: 5, marginBottom: 20, width: 138 }]}>
                                    <Image source={require('../../../assets/image/a60.png')} resizeMode='stretch' style={{ height: 144, width: 108 }}></Image>
                                    <Text style={[style.b12, { textAlign: 'center', marginTop: 10 }]}>Grand Theft Auto V</Text>
                                    <View style={[style.list, { justifyContent: 'center', marginTop: 5 }]}>
                                        <Image source={require('../../../assets/image/a63.png')} resizeMode='stretch' style={{ height: 24, width: 24 }}></Image>
                                        <Text style={[style.m12, { color: Colors.dis, marginLeft: 3 }]}>8.6 </Text>
                                    </View>
                                </View>
                            </ScrollView>
                        </View>

                        <View style={[style.list1, { marginTop: 5 }]}>
                            <Text style={[style.b14]}>Videos</Text>
                            <Text style={[style.b12, { color: Colors.pur }]}>See all</Text>
                        </View>

                        <View style={{ marginTop: 15 }}>
                            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                                <View style={[style.box1, style.shadow, { backgroundColor: Colors.bg, shadowColor: Colors.dis, margin: 5, marginBottom: 20, width: 238 }]}>
                                    <ImageBackground source={require('../../../assets/image/a61.png')} resizeMode='stretch' style={{ height: 120, width: 208 }}>
                                        <View style={{ alignItems: 'flex-start', justifyContent: 'flex-end', flex: 1, margin: 10 }}>
                                            <View style={[style.chip1, { backgroundColor: '#1E1F2070', borderRadius: 6, width: 100 }]}>
                                                <Text style={[style.m14, { color: Colors.bg, }]}>240k views</Text>
                                            </View>
                                        </View>
                                    </ImageBackground>
                                    <Text style={[style.b14, { marginTop: 10 }]}>Unranked to Challenger</Text>
                                    <Text style={[style.r12, { color: Colors.dis, marginTop: 3 }]}>21 hours ago</Text>
                                </View>
                                <View style={[style.box1, style.shadow, { backgroundColor: Colors.bg, shadowColor: Colors.dis, margin: 5, marginBottom: 20, width: 238, marginLeft: 12 }]}>
                                    <ImageBackground source={require('../../../assets/image/a62.png')} resizeMode='stretch' style={{ height: 120, width: 208 }}>
                                        <View style={{ alignItems: 'flex-start', justifyContent: 'flex-end', flex: 1, margin: 10 }}>
                                            <View style={[style.chip1, { backgroundColor: '#1E1F2070', borderRadius: 6, width: 100 }]}>
                                                <Text style={[style.m14, { color: Colors.bg, }]}>240k views</Text>
                                            </View>
                                        </View>
                                    </ImageBackground>
                                    <Text style={[style.b14, { marginTop: 10 }]}>Unranked to Challenger</Text>
                                    <Text style={[style.r12, { color: Colors.dis, marginTop: 3 }]}>21 hours ago</Text>
                                </View>
                            </ScrollView>
                        </View>

                        <View style={[style.list1, { marginTop: 5 }]}>
                            <Text style={[style.b14]}>Subscriptions</Text>
                            <Text style={[style.b12, { color: Colors.pur }]}>See all</Text>
                        </View>

                        <View style={{ marginTop: 15,marginBottom:20 }}>
                            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                                <Image source={require('../../../assets/image/a64.png')} resizeMode='stretch' style={{height:56,width:56}}></Image>
                                <Image source={require('../../../assets/image/a65.png')} resizeMode='stretch' style={{height:56,width:56,marginLeft:15}}></Image>
                                <Image source={require('../../../assets/image/a66.png')} resizeMode='stretch' style={{height:56,width:56,marginLeft:15}}></Image>
                                <Image source={require('../../../assets/image/a67.png')} resizeMode='stretch' style={{height:56,width:56,marginLeft:15}}></Image>
                                <Image source={require('../../../assets/image/a68.png')} resizeMode='stretch' style={{height:56,width:56,marginLeft:15}}></Image>
                            </ScrollView>
                        </View>

                    </ScrollView>
                </View>
            </KeyboardAvoidingView>
        </SafeAreaView>
    )
}