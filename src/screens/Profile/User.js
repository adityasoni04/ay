import { View, Text, ImageBackground, Modal, Dimensions, KeyboardAvoidingView, ScrollView, SafeAreaView, Image, TouchableOpacity, TextInput } from 'react-native'
import React, { useContext, useState } from 'react'
import { useNavigation } from '@react-navigation/native';
import style from '../../theme/style';
import { Colors } from '../../theme/color';
import { AppBar } from '@react-native-material/core';
import Icon from 'react-native-vector-icons/Ionicons';
import RBSheet from 'react-native-raw-bottom-sheet';

import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';

const width = Dimensions.get('screen').width
const height = Dimensions.get('screen').height

const Tab = createMaterialTopTabNavigator();

const Top = () => {

    return <Tab.Navigator
        screenOptions={{
            tabBarItemStyle: { width: 70, },
            tabBarStyle: { backgroundColor: Colors.bg, shadowColor: Colors.bg, marginTop: 10, },
            tabBarShowLabel: true,
            swipeEnabled: false,
            tabBarIndicatorStyle: { backgroundColor: Colors.pur, alignSelf: 'center', height: 3, borderRadius: 3, },
            tabBarPressOpacity: 0.2,
            tabBarPressColor: Colors.bg,
            // tabBarGap: 10
        }}>

        <Tab.Screen name="Post " component={Post}
            options={{
                tabBarShowLabel: true,
                tabBarLabel: ({ focused, color, }) => (
                    <View style={{
                    }}>
                        <Text style={[style.b14, { color: focused ? Colors.pur : Colors.dis, textAlign: 'center' }]}>Post </Text>
                    </View>
                ),
                headerShown: false,
            }}
        />

        <Tab.Screen name="Story" component={Post}
            options={{
                tabBarShowLabel: true,
                tabBarLabel: ({ focused, color, }) => (
                    <View style={{
                    }}>
                        <Text style={[style.b14, { color: focused ? Colors.pur : Colors.dis, textAlign: 'center' }]}>Story</Text>
                    </View>
                ),
                headerShown: false,
            }}
        />

        <Tab.Screen name="Video" component={Post}
            options={{
                tabBarShowLabel: true,
                tabBarLabel: ({ focused, color, }) => (
                    <Text style={[style.b14, { color: focused ? Colors.pur : Colors.dis, textAlign: 'center' }]}>Video</Text>
                ),
                headerShown: false,
            }}
        />

        <Tab.Screen name="Group" component={Post}
            options={{
                tabBarShowLabel: true,
                tabBarLabel: ({ focused, color, }) => (
                    <Text style={[style.b14, { color: focused ? Colors.pur : Colors.dis, textAlign: 'center' }]}>Group</Text>
                ),
                headerShown: false,
            }}
        />

    </Tab.Navigator>
}

const Post = () => {
    const navigation = useNavigation();
    return (
        <SafeAreaView style={[style.area, {}]}>
            <ScrollView showsVerticalScrollIndicator={false} style={{ marginTop: 20 }}>

                <TouchableOpacity onPress={()=>navigation.navigate('Desc')} style={[style.list, {}]}>
                    <Image source={require('../../../assets/image/a81.png')} resizeMode='stretch' style={{ height: 68, width: 108 }}></Image>
                    <View style={{ flex: 1, marginLeft: 15 }}>
                        <Text style={[style.b14, {}]}>#WarLegend Squad Cup </Text>
                        <View style={[style.list, { marginTop: 5 }]}>
                            <Text style={[style.r14, { color: Colors.dis }]}>240k views</Text>
                            <View style={{ height: 4, width: 4, backgroundColor: Colors.dis, borderRadius: 4, marginHorizontal: 12 }}></View>
                            <Text style={[style.r14, { color: Colors.dis }]}>21 hours ago</Text>
                        </View>
                    </View>
                </TouchableOpacity>

                <TouchableOpacity onPress={()=>navigation.navigate('Desc')} style={[style.list, { marginTop: 20 }]}>
                    <Image source={require('../../../assets/image/a82.png')} resizeMode='stretch' style={{ height: 68, width: 108 }}></Image>
                    <View style={{ flex: 1, marginLeft: 15 }}>
                        <Text style={[style.b14, {}]}>#WarLegend Squad Cup </Text>
                        <View style={[style.list, { marginTop: 5 }]}>
                            <Text style={[style.r14, { color: Colors.dis }]}>240k views</Text>
                            <View style={{ height: 4, width: 4, backgroundColor: Colors.dis, borderRadius: 4, marginHorizontal: 12 }}></View>
                            <Text style={[style.r14, { color: Colors.dis }]}>21 hours ago</Text>
                        </View>
                    </View>
                </TouchableOpacity>

                <TouchableOpacity onPress={()=>navigation.navigate('Desc')} style={[style.list, { marginTop: 20 }]}>
                    <Image source={require('../../../assets/image/a83.png')} resizeMode='stretch' style={{ height: 68, width: 108 }}></Image>
                    <View style={{ flex: 1, marginLeft: 15 }}>
                        <Text style={[style.b14, {}]}>#WarLegend Squad Cup </Text>
                        <View style={[style.list, { marginTop: 5 }]}>
                            <Text style={[style.r14, { color: Colors.dis }]}>240k views</Text>
                            <View style={{ height: 4, width: 4, backgroundColor: Colors.dis, borderRadius: 4, marginHorizontal: 12 }}></View>
                            <Text style={[style.r14, { color: Colors.dis }]}>21 hours ago</Text>
                        </View>
                    </View>
                </TouchableOpacity>

                <TouchableOpacity onPress={()=>navigation.navigate('Desc')} style={[style.list, { marginVertical: 20 }]}>
                    <Image source={require('../../../assets/image/a84.png')} resizeMode='stretch' style={{ height: 68, width: 108 }}></Image>
                    <View style={{ flex: 1, marginLeft: 15 }}>
                        <Text style={[style.b14, {}]}>#WarLegend Squad Cup </Text>
                        <View style={[style.list, { marginTop: 5 }]}>
                            <Text style={[style.r14, { color: Colors.dis }]}>240k views</Text>
                            <View style={{ height: 4, width: 4, backgroundColor: Colors.dis, borderRadius: 4, marginHorizontal: 12 }}></View>
                            <Text style={[style.r14, { color: Colors.dis }]}>21 hours ago</Text>
                        </View>
                    </View>
                </TouchableOpacity>

            </ScrollView>
        </SafeAreaView>
    )
}
export default function User() {
    const navigation = useNavigation();
    return (
        <SafeAreaView style={[style.area, { backgroundColor: Colors.bg }]}>
            <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : null}>
                <View style={[style.main, { backgroundColor: Colors.bg, marginTop: Platform.OS === 'ios' ? 10 : 0 }]}>

                    <AppBar
                        color={Colors.bg}
                        elevation={0}
                        centerTitle={true}
                        title='Nembo Lukeni '
                        titleStyle={[style.b12, {}]}
                        leading={<TouchableOpacity onPress={() => navigation.navigate('MyTabs')} >
                            <Icon name='chevron-back' size={22} color={Colors.txt} />
                        </TouchableOpacity>}
                        trailing={<View style={[style.list]}>
                            <TouchableOpacity onPress={() => navigation.navigate('SResult')}>
                                <Icon name='search' size={20} color={Colors.txt} style={{ marginRight: 10 }} />
                            </TouchableOpacity>
                            <Icon name='ellipsis-vertical' size={20} color={Colors.txt} />
                        </View>}
                    />


                    <View style={[style.list, { justifyContent: 'space-between' }]}>
                        <Image source={require('../../../assets/image/a69.png')} resizeMode='stretch' style={{ height: 80, width: 80 }}></Image>
                        <View style={{ alignItems: 'center' }}>
                            <Text style={[style.apptitle, { color: Colors.red }]}>203</Text>
                            <Text style={[style.r12, { color: Colors.dis }]}>Post</Text>
                        </View>
                        <View style={{ alignItems: 'center' }}>
                            <Text style={[style.apptitle, { color: Colors.red }]}>2.8m</Text>
                            <Text style={[style.r12, { color: Colors.dis }]}>Followers</Text>
                        </View>
                        <View style={{ alignItems: 'center', marginRight: 20 }}>
                            <Text style={[style.apptitle, { color: Colors.red }]}>89</Text>
                            <Text style={[style.r12, { color: Colors.dis }]}>Following</Text>
                        </View>
                    </View>

                    <Text style={[style.b16, { marginTop: 20 }]}>Nembo Lukeni </Text>
                    <Text style={[style.m14, { color: Colors.dis, marginTop: 5 }]}>Frend come on, paly with me</Text>

                    <View style={[style.list, { marginTop: 15 }]}>  
                        <View style={[style.icon1, { backgroundColor: '#8F92A180' }]}>
                            <Icon name='radio' size={24} color={Colors.bg}></Icon>
                        </View>
                        <View style={[style.icon1, { backgroundColor: '#8F92A180', marginHorizontal: 15 }]}>
                            <Icon name='megaphone-outline' size={24} color={Colors.bg}></Icon>
                        </View>
                        <View  style={[style.icon1, { backgroundColor: '#8F92A180' }]}>
                            <Image source={require('../../../assets/image/a70.png')} resizeMode='stretch' style={{ height: 40, width: 40 }}></Image>
                        </View>
                    </View>

                    <View style={[style.box, style.shadow, { backgroundColor: Colors.bg, shadowColor: Colors.dis, marginHorizontal: 5, marginTop: 20, borderRadius: 16 }]}>
                        <View style={[style.list1, {}]}>
                            <Image source={require('../../../assets/image/a71.png')} resizeMode='stretch' style={{ height: 40, width: 40 }}></Image>
                            <Image source={require('../../../assets/image/a72.png')} resizeMode='stretch' style={{ height: 40, width: 40 }}></Image>
                            <Image source={require('../../../assets/image/a73.png')} resizeMode='stretch' style={{ height: 40, width: 40 }}></Image>
                            <Image source={require('../../../assets/image/a74.png')} resizeMode='stretch' style={{ height: 40, width: 40 }}></Image>
                            <Image source={require('../../../assets/image/a75.png')} resizeMode='stretch' style={{ height: 40, width: 40 }}></Image>
                        </View>
                        <View style={[style.list1, { marginTop: 20 }]}>
                            <Image source={require('../../../assets/image/a76.png')} resizeMode='stretch' style={{ height: 40, width: 40 }}></Image>
                            <Image source={require('../../../assets/image/a77.png')} resizeMode='stretch' style={{ height: 40, width: 40 }}></Image>
                            <Image source={require('../../../assets/image/a78.png')} resizeMode='stretch' style={{ height: 40, width: 40 }}></Image>
                            <Image source={require('../../../assets/image/a79.png')} resizeMode='stretch' style={{ height: 40, width: 40 }}></Image>
                            <Image source={require('../../../assets/image/a80.png')} resizeMode='stretch' style={{ height: 40, width: 40 }}></Image>
                        </View>
                    </View>

                    <Top></Top>

                </View>
                
            </KeyboardAvoidingView>
        </SafeAreaView>
    )
}