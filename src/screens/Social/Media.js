import { View, Dimensions, Text, SafeAreaView, Modal, TextInput, StatusBar, TouchableOpacity, Image, ScrollView, KeyboardAvoidingView, ImageBackground } from 'react-native'
import React, { useState, useContext } from 'react'
import style from '../../theme/style';
import { Colors } from '../../theme/color';
import { useNavigation } from '@react-navigation/native';
import { AppBar, HStack } from '@react-native-material/core';
import Icon from 'react-native-vector-icons/Ionicons';

const width = Dimensions.get('screen').width
const height = Dimensions.get('screen').height

export default function Media() {
    const navigation = useNavigation();
    return (
        <SafeAreaView style={[style.area, { backgroundColor: Colors.txt }]}>
            <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : null} >
                <View style={[style.main, { marginTop: 10, backgroundColor: Colors.txt }]}>

                    <AppBar
                        elevation={0}
                        color={Colors.txt}
                        centerTitle={true}
                        title={<Text style={[style.r12, { color: Colors.secondary }]}>Media</Text>}
                        leading={<TouchableOpacity onPress={() => navigation.navigate('MyTabs')}>
                            <Icon name='chevron-back' size={22} color={Colors.secondary} />
                        </TouchableOpacity>}
                        trailing={<HStack>
                            <Icon name='volume-high-outline' size={20} color={Colors.secondary} />
                            <Image source={require('../../../assets/image/s16.png')} resizeMode='stretch' style={{ height: 20, width: 20, marginLeft: 10 }} />
                        </HStack>}
                    />

                    <ScrollView showsVerticalScrollIndicator={false} style={{ marginTop: 15 }}>

                        <View style={[style.list]}>
                            <Image source={require('../../../assets/image/s37.png')} resizeMode='stretch' style={{ height: 28, width: 28, }} />
                            <View style={{ marginLeft: 10, flex: 1 }}>
                                <Text style={[style.r14, { color: Colors.dis, }]}>by KartRider Rush </Text>
                                <Text style={[style.r12, { color: Colors.secondary }]}>28-5</Text>
                            </View>
                            <View style={[style.follow, { backgroundColor: '#0ABAC920' }]}>
                                <Text style={[style.r12, { color: Colors.primary }]}>+Follow</Text>
                            </View>
                            <Icon name='ellipsis-horizontal' size={20} color={Colors.secondary} style={{ marginLeft: 7 }} />
                        </View>

                        <Image source={require('../../../assets/image/s74.png')} resizeMode='stretch' style={{ height: height / 2.5, width: width - 40, marginTop: 20 }} />

                        <View style={[style.list, { marginTop: 15 }]}>
                            <View style={{ flex: 1 }}>
                                <Text style={[style.r14, { color: Colors.secondary }]}>Sow the opponent #1</Text>
                                <View style={[style.list, { marginTop: 5 }]}>
                                    <Text style={[style.r14, { color: Colors.dis }]}>520 plays </Text>
                                    <Text style={[style.r14, { color: Colors.dis, marginLeft: 10 }]}>10 reviews </Text>
                                </View>
                            </View>
                            <TouchableOpacity onPress={()=>navigation.navigate('FDetail')}>
                                <Text style={[style.r12, { color: Colors.pur }]}>See details </Text>
                            </TouchableOpacity>
                        </View>

                        <View style={[style.divider, { backgroundColor: Colors.dis }]}></View>

                        <View style={[style.list, { marginTop: 10 }]}>
                            <Icon name='heart-outline' size={20} color={Colors.secondary} />
                            <Text style={[style.r12, { color: Colors.secondary, marginLeft: 7, marginRight: 12 }]}>355 </Text>
                            <Icon name='chatbubble-ellipses-outline' size={20} color={Colors.secondary} />
                            <Text style={[style.r12, { color: Colors.secondary, marginLeft: 7, marginRight: 12 }]}>355 </Text>
                            <Icon name='paper-plane-outline' size={20} color={Colors.secondary} />
                        </View>

                    </ScrollView>

                </View>
            </KeyboardAvoidingView>
        </SafeAreaView>
    )
}