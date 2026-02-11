import { View, Text, ImageBackground, Modal, Dimensions, KeyboardAvoidingView, ScrollView, SafeAreaView, Image, TouchableOpacity, TextInput } from 'react-native'
import React, { useContext, useState } from 'react'
import { useNavigation } from '@react-navigation/native';
import style from '../../theme/style';
import { Colors } from '../../theme/color';
import { AppBar } from '@react-native-material/core';
import Icon from 'react-native-vector-icons/Ionicons';

const height = Dimensions.get('screen').height
const width = Dimensions.get('screen').width

export default function Search() {
    const navigation = useNavigation();
    return (
        <SafeAreaView style={[style.area, { backgroundColor: Colors.bg }]}>
            <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : null}>
                <View style={[style.main, { backgroundColor: Colors.bg, marginTop: Platform.OS === 'ios' ? 10 : 0 }]}>

                    <View style={[style.list, { marginTop: 15 }]}>
                        <TouchableOpacity onPress={() => navigation.navigate('Favourite')}>
                            <Icon name='chevron-back' size={22} color={Colors.txt} />
                        </TouchableOpacity>
                        <View style={[style.inputContainer, { marginTop: 8, flex: 1, marginLeft: 15 }]}>
                            <Icon name='scan-outline' size={18} color={Colors.txt}></Icon>
                            <TextInput placeholder='Search and discover…'
                                selectionColor={Colors.primary}
                                placeholderTextColor={Colors.dis}
                                style={[style.r14, { flex: 1, marginLeft: 10 }]}
                            />
                            <Icon name='close-circle-outline' size={18} color={Colors.txt}></Icon>
                        </View>
                    </View>

                    <ScrollView showsVerticalScrollIndicator={false} style={{ marginTop: 15, }}>

                        <View style={[style.list, { marginTop: 5 }]}>
                            <Icon name='pricetag-outline' size={18} color={Colors.txt}></Icon>
                            <Text style={[style.b16, { marginLeft: 15 }]}>History searched</Text>
                        </View>

                        <View style={[style.chip, { marginTop: 15, width: 155 }]}>
                            <Text style={[style.r14, { color: Colors.dis }]}>Call of Duty: Mobile</Text>
                        </View>

                        <View style={[style.list, { marginTop: 30 }]}>
                            <Icon name='flame-outline' size={18} color={Colors.txt}></Icon>
                            <Text style={[style.b16, { marginLeft: 15 }]}>Tags common </Text>
                        </View>

                        <View>
                            <ScrollView horizontal showsHorizontalScrollIndicator={false}>

                                <View>
                                    <View style={[style.list, { marginTop: 20 }]}>
                                        <View style={[style.chip, { paddingHorizontal: 15, flex: 0 }]}>
                                            <Text style={[style.r14, { color: Colors.dis }]}>Pokemon Fire Red</Text>
                                        </View>
                                        <View style={[style.chip, { paddingHorizontal: 15, flex: 0, marginHorizontal: 12 }]}>
                                            <Text style={[style.r14, { color: Colors.dis }]}>Clash of clan</Text>
                                        </View>
                                        <View style={[style.chip, { paddingHorizontal: 15, flex: 0 }]}>
                                            <Text style={[style.r14, { color: Colors.dis }]}>The Magic Elevator</Text>
                                        </View>
                                    </View>

                                    <View style={[style.list, { marginTop: 15 }]}>
                                        <View style={[style.chip, { paddingHorizontal: 15, flex: 0 }]}>
                                            <Text style={[style.r14, { color: Colors.dis }]}>Ruins Seekers</Text>
                                        </View>
                                        <View style={[style.chip, { paddingHorizontal: 15, flex: 0, marginHorizontal: 12 }]}>
                                            <Text style={[style.r14, { color: Colors.dis }]}>Dungeon Defenders: Awakened </Text>
                                        </View>
                                    </View>

                                    <View style={[style.list, { marginTop: 15 }]}>
                                        <View style={[style.chip, { paddingHorizontal: 15, flex: 0 }]}>
                                            <Text style={[style.r14, { color: Colors.dis }]}>Game for peace</Text>
                                        </View>
                                        <View style={[style.chip, { paddingHorizontal: 15, flex: 0, marginHorizontal: 12 }]}>
                                            <Text style={[style.r14, { color: Colors.dis }]}>Pubg mobile</Text>
                                        </View>
                                        <View style={[style.chip, { paddingHorizontal: 15, flex: 0 }]}>
                                            <Text style={[style.r14, { color: Colors.dis }]}>HaberDashers</Text>
                                        </View>
                                    </View>

                                    <View style={[style.list, { marginTop: 15 }]}>
                                        <View style={[style.chip, { paddingHorizontal: 15, flex: 0 }]}>
                                            <Text style={[style.r14, { color: Colors.dis }]}>Call of duty</Text>
                                        </View>
                                        <View style={[style.chip, { paddingHorizontal: 15, marginHorizontal: 12, flex: 0 }]}>
                                            <Text style={[style.r14, { color: Colors.dis }]}>Identity</Text>
                                        </View>

                                    </View>

                                </View>
                            </ScrollView>
                        </View>


                        <TouchableOpacity onPress={() => navigation.navigate('Tag')} style={[style.list, { marginTop: 30 }]}>
                            <Icon name='pricetag-outline' size={18} color={Colors.txt}></Icon>
                            <Text style={[style.b16, { marginLeft: 15 }]}>Hot Tag </Text>
                        </TouchableOpacity>

                        <View>
                            <ScrollView horizontal showsHorizontalScrollIndicator={false}>

                                <View>
                                    <View style={[style.list, { marginTop: 20 }]}>
                                        <View style={[style.chip, { paddingHorizontal: 15, flex: 0 }]}>
                                            <Text style={[style.r14, { color: Colors.dis }]}>God of war</Text>
                                        </View>
                                        <View style={[style.chip, { paddingHorizontal: 15, flex: 0, marginHorizontal: 12 }]}>
                                            <Text style={[style.r14, { color: Colors.dis }]}>Platformer</Text>
                                        </View>
                                        <View style={[style.chip, { paddingHorizontal: 15, flex: 0 }]}>
                                            <Text style={[style.r14, { color: Colors.dis }]}>Open World </Text>
                                        </View>
                                    </View>

                                    <View style={[style.list, { marginTop: 15 }]}>
                                        <View style={[style.chip, { paddingHorizontal: 15, flex: 0 }]}>
                                            <Text style={[style.r14, { color: Colors.dis }]}>Ruins Seekers</Text>
                                        </View>
                                        <View style={[style.chip, { paddingHorizontal: 15, flex: 0, marginHorizontal: 12 }]}>
                                            <Text style={[style.r14, { color: Colors.dis }]}>Fly punch Boom!</Text>
                                        </View>
                                        <View style={[style.chip, { paddingHorizontal: 15, flex: 0 }]}>
                                            <Text style={[style.r14, { color: Colors.dis }]}>Creative</Text>
                                        </View>
                                    </View>

                                    <View style={[style.list, { marginTop: 15 }]}>
                                        <View style={[style.chip, { paddingHorizontal: 15, flex: 0 }]}>
                                            <Text style={[style.r14, { color: Colors.dis }]}>Compilation</Text>
                                        </View>
                                        <View style={[style.chip, { paddingHorizontal: 15, marginHorizontal: 12, flex: 0 }]}>
                                            <Text style={[style.r14, { color: Colors.dis }]}>Autobattler</Text>
                                        </View>

                                    </View>

                                </View>
                            </ScrollView>
                        </View>

                        <TouchableOpacity onPress={()=>navigation.navigate('Sugest')}>
                            <Text style={[style.b16, { marginTop: 30 }]}>Suggested </Text>
                        </TouchableOpacity>

                        <View style={[style.list, { marginTop: 20 ,marginBottom:20}]}>
                            <Image source={require('../../../assets/image/a25.png')} resizeMode='stretch' style={{ height: 56, width: 56 }}></Image>
                            <View style={{ flex: 1, marginLeft: 15 }}>
                                <Text style={[style.b14]}>Geometry Dash World </Text>
                                <Text style={[style.m12, { color: Colors.dis, marginTop: 2 }]}>by Chongrak </Text>
                            </View>
                            <View style={[style.follow, { height: 32 }]}>
                                <Text style={[style.b12, { color: Colors.bg }]}>News</Text>
                            </View>
                        </View>

                    </ScrollView>
                </View>
            </KeyboardAvoidingView>
        </SafeAreaView>
    )
}