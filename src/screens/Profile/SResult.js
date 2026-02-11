import { View, Text, ImageBackground, Modal, Dimensions, KeyboardAvoidingView, ScrollView, SafeAreaView, Image, TouchableOpacity, TextInput } from 'react-native'
import React, { useContext, useState } from 'react'
import { useNavigation } from '@react-navigation/native';
import style from '../../theme/style';
import { Colors } from '../../theme/color';
import { AppBar } from '@react-native-material/core';
import Icon from 'react-native-vector-icons/Ionicons';

import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';

const width = Dimensions.get('screen').width
const height = Dimensions.get('screen').height

const Tab = createMaterialTopTabNavigator();

const Top = () => {

    return <Tab.Navigator
        screenOptions={{
            tabBarStyle: { backgroundColor: Colors.bg, shadowColor: Colors.bg, marginTop: 10, },
            tabBarShowLabel: true,
            swipeEnabled: false,
            tabBarIndicatorStyle: { backgroundColor: Colors.pur, alignSelf: 'center', },
            tabBarPressOpacity: 0.2,
            tabBarPressColor: Colors.bg,
            // tabBarGap: 10
        }}>

        <Tab.Screen name="Complex " component={Complex}
            options={{
                tabBarShowLabel: true,
                tabBarLabel: ({ focused, color, }) => (
                    <View style={{
                    }}>
                        <Text style={[style.b14, { color: focused ? Colors.pur : Colors.dis, textAlign: 'center' }]}>Complex </Text>
                    </View>
                ),
                headerShown: false,
            }}
        />

        <Tab.Screen name="Forums" component={Complex}
            options={{
                tabBarShowLabel: true,
                tabBarLabel: ({ focused, color, }) => (
                    <View style={{
                    }}>
                        <Text style={[style.b14, { color: focused ? Colors.pur : Colors.dis, textAlign: 'center' }]}>Forums</Text>
                    </View>
                ),
                headerShown: false,
            }}
        />

        <Tab.Screen name="Post" component={User}
            options={{
                tabBarShowLabel: true,
                tabBarLabel: ({ focused, color, }) => (
                    <Text style={[style.b14, { color: focused ? Colors.pur : Colors.dis, textAlign: 'center' }]}>Post</Text>
                ),
                headerShown: false,
            }}
        />

        <Tab.Screen name="User" component={User}
            options={{
                tabBarShowLabel: true,
                tabBarLabel: ({ focused, color, }) => (
                    <Text style={[style.b14, { color: focused ? Colors.pur : Colors.dis, textAlign: 'center' }]}>User</Text>
                ),
                headerShown: false,
            }}
        />

    </Tab.Navigator>
}

const Complex = () => {
    const navigation = useNavigation();
    return (
        <SafeAreaView style={[style.area, {}]}>
            <ScrollView showsVerticalScrollIndicator={false} style={{ marginTop: 20 }}>

                <Text style={[style.m14, { color: Colors.dis }]}>Are you searching for <Text style={[style.b14, {}]}>Pubg</Text></Text>

                <View style={[style.list, style.box1, style.shadow, { backgroundColor: Colors.bg, shadowColor: Colors.dis, margin: 5, marginTop: 20 }]}>
                    <ImageBackground source={require('../../../assets/image/a26.png')} resizeMode='stretch' style={{ width: 96, height: 88 }}>
                        <View style={{ alignItems: 'flex-start', justifyContent: 'flex-end', flex: 1, margin: 10 }}>
                            <View style={[style.chip1, { height: 16, width: 40, backgroundColor: '#1E1F2070', borderRadius: 6 }]}>
                                <Text style={[style.r10, { color: Colors.bg, fontSize: 8 }]}>12:56</Text>
                            </View>
                        </View>
                    </ImageBackground>
                    <View style={{ flex: 1, marginLeft: 15 }}>
                        <Text style={[style.b14, {}]}>Event <Text style={[style.b14, { color: Colors.red }]}>PubG</Text> mobile AZ</Text>
                        <Text style={[style.m12, { color: Colors.dis, lineHeight: 16, marginTop: 3 }]}>Multiplayer Adventure Steam Tranplant</Text>
                        <Text style={[style.m12, { color: Colors.dis, marginTop: 3 }]}>72 players</Text>
                    </View>
                </View>

                <View style={[style.list, style.box1, style.shadow, { backgroundColor: Colors.bg, shadowColor: Colors.dis, margin: 5, marginTop: 20 }]}>
                    <ImageBackground source={require('../../../assets/image/a27.png')} resizeMode='stretch' style={{ width: 96, height: 88 }}>
                        <View style={{ alignItems: 'flex-start', justifyContent: 'flex-end', flex: 1, margin: 10 }}>
                            <View style={[style.chip1, { height: 16, width: 40, backgroundColor: '#1E1F2070', borderRadius: 6 }]}>
                                <Text style={[style.r10, { color: Colors.bg, fontSize: 8 }]}>12:56</Text>
                            </View>
                        </View>
                    </ImageBackground>
                    <View style={{ flex: 1, marginLeft: 15 }}>
                        <Text style={[style.b14, {}]}>Event <Text style={[style.b14, { color: Colors.red }]}>PubG</Text> mobile AZ</Text>
                        <Text style={[style.m12, { color: Colors.dis, lineHeight: 16, marginTop: 3 }]}>Multiplayer Adventure Steam Tranplant</Text>
                        <Text style={[style.m12, { color: Colors.dis, marginTop: 3 }]}>72 players</Text>
                    </View>
                </View>

                <View style={[style.list, style.box1, style.shadow, { backgroundColor: Colors.bg, shadowColor: Colors.dis, margin: 5, marginTop: 20 }]}>
                    <ImageBackground source={require('../../../assets/image/a28.png')} resizeMode='stretch' style={{ width: 96, height: 88 }}>
                        <View style={{ alignItems: 'flex-start', justifyContent: 'flex-end', flex: 1, margin: 10 }}>
                            <View style={[style.chip1, { height: 16, width: 40, backgroundColor: '#1E1F2070', borderRadius: 6 }]}>
                                <Text style={[style.r10, { color: Colors.bg, fontSize: 8 }]}>12:56</Text>
                            </View>
                        </View>
                    </ImageBackground>
                    <View style={{ flex: 1, marginLeft: 15 }}>
                        <Text style={[style.b14, {}]}>Event <Text style={[style.b14, { color: Colors.red }]}>PubG</Text> mobile AZ</Text>
                        <Text style={[style.m12, { color: Colors.dis, lineHeight: 16, marginTop: 3 }]}>Multiplayer Adventure Steam Tranplant</Text>
                        <Text style={[style.m12, { color: Colors.dis, marginTop: 3 }]}>72 players</Text>
                    </View>
                </View>

                <View style={[style.list, style.box1, style.shadow, { backgroundColor: Colors.bg, shadowColor: Colors.dis, margin: 5, marginTop: 20, marginBottom: 20 }]}>
                    <ImageBackground source={require('../../../assets/image/a27.png')} resizeMode='stretch' style={{ width: 96, height: 88 }}>
                        <View style={{ alignItems: 'flex-start', justifyContent: 'flex-end', flex: 1, margin: 10 }}>
                            <View style={[style.chip1, { height: 16, width: 40, backgroundColor: '#1E1F2070', borderRadius: 6 }]}>
                                <Text style={[style.r10, { color: Colors.bg, fontSize: 8 }]}>12:56</Text>
                            </View>
                        </View>
                    </ImageBackground>
                    <View style={{ flex: 1, marginLeft: 15 }}>
                        <Text style={[style.b14, {}]}>Event <Text style={[style.b14, { color: Colors.red }]}>PubG</Text> mobile AZ</Text>
                        <Text style={[style.m12, { color: Colors.dis, lineHeight: 16, marginTop: 3 }]}>Multiplayer Adventure Steam Tranplant</Text>
                        <Text style={[style.m12, { color: Colors.dis, marginTop: 3 }]}>72 players</Text>
                    </View>
                </View>

            </ScrollView>
        </SafeAreaView>
    )
}

const User = () => {
    const navigation = useNavigation();
    return (
        <SafeAreaView style={[style.area, {}]}>
            <ScrollView showsVerticalScrollIndicator={false} style={{ marginTop: 20 }}>

                <View style={[style.list, { }]}>
                    <Image source={require('../../../assets/image/a29.png')} resizeMode='stretch' style={{ height: 48, width: 48 }}></Image>
                    <View style={{ flex: 1, marginLeft: 15 }}>
                        <Text style={[style.b14]}>Master Pubg</Text>
                        <Text style={[style.m12, { color: Colors.dis, marginTop: 2 }]}>Af Gaming pro gamer</Text>
                    </View>
                    <View style={[style.follow, { backgroundColor:Colors.follow }]}>
                        <Text style={[style.b12, { color: Colors.primary }]}>+ Follow</Text>
                    </View>
                </View>

                <View style={[style.list, { marginTop:20}]}>
                    <Image source={require('../../../assets/image/a30.png')} resizeMode='stretch' style={{ height: 48, width: 48 }}></Image>
                    <View style={{ flex: 1, marginLeft: 15 }}>
                        <Text style={[style.b14]}>Nkechi</Text>
                        <Text style={[style.m12, { color: Colors.dis, marginTop: 2 }]}>Af Gaming pro gamer</Text>
                    </View>
                    <View style={[style.follow, { backgroundColor:Colors.follow }]}>
                        <Text style={[style.b12, { color: Colors.primary }]}>+ Follow</Text>
                    </View>
                </View>

                <View style={[style.list, { marginTop:20}]}>
                    <Image source={require('../../../assets/image/a31.png')} resizeMode='stretch' style={{ height: 48, width: 48 }}></Image>
                    <View style={{ flex: 1, marginLeft: 15 }}>
                        <Text style={[style.b14]}>Thanawan Chadee</Text>
                        <Text style={[style.m12, { color: Colors.dis, marginTop: 2 }]}>Af Gaming pro gamer</Text>
                    </View>
                    <View style={[style.follow, { backgroundColor:Colors.follow }]}>
                        <Text style={[style.b12, { color: Colors.primary }]}>+ Follow</Text>
                    </View>
                </View>

                <View style={[style.list, { marginTop:20}]}>
                    <Image source={require('../../../assets/image/a32.png')} resizeMode='stretch' style={{ height: 48, width: 48 }}></Image>
                    <View style={{ flex: 1, marginLeft: 15 }}>
                        <Text style={[style.b14]}>Rafeeda El Nouri</Text>
                        <Text style={[style.m12, { color: Colors.dis, marginTop: 2 }]}>Af Gaming pro gamer</Text>
                    </View>
                    <View style={[style.follow, { backgroundColor:Colors.follow }]}>
                        <Text style={[style.b12, { color: Colors.primary }]}>+ Follow</Text>
                    </View>
                </View>

                <View style={[style.list, { marginTop:20}]}>
                    <Image source={require('../../../assets/image/a33.png')} resizeMode='stretch' style={{ height: 48, width: 48 }}></Image>
                    <View style={{ flex: 1, marginLeft: 15 }}>
                        <Text style={[style.b14]}>Phawta Tuntayakul</Text>
                        <Text style={[style.m12, { color: Colors.dis, marginTop: 2 }]}>Af Gaming pro gamer</Text>
                    </View>
                    <View style={[style.follow, { backgroundColor:Colors.follow }]}>
                        <Text style={[style.b12, { color: Colors.primary }]}>+ Follow</Text>
                    </View>
                </View>

                <View style={[style.list, { marginTop:20}]}>
                    <Image source={require('../../../assets/image/a34.png')} resizeMode='stretch' style={{ height: 48, width: 48 }}></Image>
                    <View style={{ flex: 1, marginLeft: 15 }}>
                        <Text style={[style.b14]}>Morganne Flaherty</Text>
                        <Text style={[style.m12, { color: Colors.dis, marginTop: 2 }]}>Af Gaming pro gamer</Text>
                    </View>
                    <View style={[style.follow, { backgroundColor:Colors.follow }]}>
                        <Text style={[style.b12, { color: Colors.primary }]}>+ Follow</Text>
                    </View>
                </View>

                <View style={[style.list, { marginTop:20}]}>
                    <Image source={require('../../../assets/image/a35.png')} resizeMode='stretch' style={{ height: 48, width: 48 }}></Image>
                    <View style={{ flex: 1, marginLeft: 15 }}>
                        <Text style={[style.b14]}>Merrile Burgett</Text>
                        <Text style={[style.m12, { color: Colors.dis, marginTop: 2 }]}>Af Gaming pro gamer</Text>
                    </View>
                    <View style={[style.follow, { backgroundColor:Colors.follow }]}>
                        <Text style={[style.b12, { color: Colors.primary }]}>+ Follow</Text>
                    </View>
                </View>

                <View style={[style.list, { marginTop:20}]}>
                    <Image source={require('../../../assets/image/a36.png')} resizeMode='stretch' style={{ height: 48, width: 48 }}></Image>
                    <View style={{ flex: 1, marginLeft: 15 }}>
                        <Text style={[style.b14]}>Bárbara Cotilla</Text>
                        <Text style={[style.m12, { color: Colors.dis, marginTop: 2 }]}>Af Gaming pro gamer</Text>
                    </View>
                    <View style={[style.follow, { backgroundColor:Colors.follow }]}>
                        <Text style={[style.b12, { color: Colors.primary }]}>+ Follow</Text>
                    </View>
                </View>

                <View style={[style.list, { marginTop:20}]}>
                    <Image source={require('../../../assets/image/a37.png')} resizeMode='stretch' style={{ height: 48, width: 48 }}></Image>
                    <View style={{ flex: 1, marginLeft: 15 }}>
                        <Text style={[style.b14]}>Adaora Azubuike</Text>
                        <Text style={[style.m12, { color: Colors.dis, marginTop: 2 }]}>Af Gaming pro gamer</Text>
                    </View>
                    <View style={[style.follow, { backgroundColor:Colors.follow }]}>
                        <Text style={[style.b12, { color: Colors.primary }]}>+ Follow</Text>
                    </View>
                </View>

            </ScrollView>
        </SafeAreaView>
    )
}

export default function SResult() {
    const navigation = useNavigation();
    return (
        <SafeAreaView style={[style.area, { backgroundColor: Colors.bg }]}>
            <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : null}>
                <View style={[style.main, { backgroundColor: Colors.bg, marginTop: Platform.OS === 'ios' ? 10 : 0 }]}>

                    <View style={[style.list, { marginTop: 15 }]}>
                        <TouchableOpacity onPress={()=>navigation.navigate('User')}>
                            <Icon name='chevron-back' size={22} color={Colors.txt} />       
                        </TouchableOpacity>
                        <View style={[style.inputContainer, { marginTop: 8, flex: 1, marginLeft: 15 }]}>
                        <Icon name='scan-outline' size={18} color={Colors.txt}></Icon>
                            <TextInput placeholder='Pubg Mobile '
                                selectionColor={Colors.primary}
                                placeholderTextColor={Colors.dis}
                                style={[style.r14, { flex: 1, marginLeft: 10 }]}
                            />
                            <Icon name='close-circle-outline' size={18} color={Colors.txt}></Icon>
                        </View>
                    </View>

                    <Top></Top>

                </View>
            </KeyboardAvoidingView>
        </SafeAreaView>
    )
}