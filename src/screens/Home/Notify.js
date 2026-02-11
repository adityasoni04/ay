import { View, Dimensions, Text, SafeAreaView, TextInput, StatusBar, TouchableOpacity, Image, ScrollView, KeyboardAvoidingView, ImageBackground } from 'react-native'
import React, { useState, useContext } from 'react'
import style from '../../theme/style';
import { Colors } from '../../theme/color';
import { useNavigation } from '@react-navigation/native';
import { AppBar, HStack } from '@react-native-material/core';
import Icon from 'react-native-vector-icons/Ionicons';

const width = Dimensions.get('screen').width
const height = Dimensions.get('screen').height

export default function Notify() {
    const navigation = useNavigation();
    return (
        <SafeAreaView style={[style.area,]}>
            <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : null} >
                <View style={[style.main, { marginTop: 10, }]}>

                    <AppBar
                        elevation={0}
                        color={Colors.bg}
                        centerTitle={true}
                        title={<Text style={[style.r12, {}]}>Notifications</Text>}
                        leading={<TouchableOpacity onPress={() => navigation.navigate('MyTabs')}>
                            <Icon name='chevron-back' size={24} color={Colors.txt} />
                        </TouchableOpacity>}
                        trailing={<HStack>
                            <Icon name='ellipsis-vertical' size={24} color={Colors.txt} />
                        </HStack>}
                    />

                    <ScrollView showsVerticalScrollIndicator={false} style={{ marginTop: 15 }}>

                        <View style={[style.list]}>
                            <Text style={[style.r14, { color: Colors.pur, }]}>Reply</Text>
                            <Text style={[style.r14, { color: Colors.dis, marginLeft: 15 }]}>Fire</Text>
                            <Text style={[style.r14, { color: Colors.dis, marginLeft: 15 }]}>Following</Text>
                            <Text style={[style.r14, { color: Colors.dis, marginLeft: 15 }]}>Unread</Text>
                        </View>

                        <View style={[style.list, { marginTop: 30 }]}>
                            <View style={{ height: 52, width: 8, backgroundColor: Colors.primary, borderRadius: 10 }}></View>
                            <View style={[style.box1, style.list, { flex: 1, marginLeft: -4, paddingVertical: 18 }]}>
                                <Image source={require('../../../assets/image/s13.png')} resizeMode='stretch' style={{ height: 32, width: 32, }} />
                                <View style={{ marginLeft: 12, flex: 1 }}>
                                    <View style={[style.list]}>
                                        <Text style={[style.r14, {}]}>Cecilia Sharp</Text>
                                        <View style={{ height: 6, width: 6, backgroundColor: Colors.red, borderRadius: 7, marginHorizontal: 12 }}></View>
                                        <Text style={[style.r12, { color: Colors.dis }]}>2min</Text>
                                    </View>
                                    <Text style={[style.r12, { color: Colors.dis, marginTop: 5 }]}>Published a new video</Text>
                                </View>
                                <Image source={require('../../../assets/image/s14.png')} resizeMode='stretch' style={{ height: 44, width: 56, }} />
                            </View>
                        </View>

                        <View style={[style.list, { marginTop: 15 }]}>
                            <View style={{ height: 52, width: 8, backgroundColor: Colors.primary, borderRadius: 10 }}></View>
                            <View style={[style.box1, style.list, { flex: 1, marginLeft: -4, paddingVertical: 18 }]}>
                                <Image source={require('../../../assets/image/s15.png')} resizeMode='stretch' style={{ height: 32, width: 32, }} />
                                <View style={{ marginLeft: 12, flex: 1, marginRight: 7 }}>
                                    <View style={[style.list]}>
                                        <Text style={[style.r14, {}]}>Battlefield 1</Text>
                                        <View style={{ height: 6, width: 6, backgroundColor: Colors.red, borderRadius: 7, marginHorizontal: 12 }}></View>
                                        <Text style={[style.r12, { color: Colors.dis }]}>2min</Text>
                                    </View>
                                    <Text style={[style.r12, { color: Colors.dis, marginTop: 5 }]}>You got a new achievement Break yourplans. </Text>
                                </View>
                                <View style={[style.box3, { justifyContent: 'center', alignItems: 'center' }]}>
                                    <Image source={require('../../../assets/image/s16.png')} resizeMode='stretch' style={{ height: 17, width: 17, }} />
                                </View>
                            </View>
                        </View>

                        <View style={[style.list, { marginTop: 15 }]}>
                            <View style={{ height: 52, width: 8, backgroundColor: '#8F92A120', borderRadius: 10 }}></View>
                            <View style={[style.box1, style.list, { flex: 1, marginLeft: -4, paddingVertical: 18 }]}>
                                <Image source={require('../../../assets/image/s17.png')} resizeMode='stretch' style={{ height: 32, width: 32, }} />
                                <View style={{ marginLeft: 12, flex: 1 }}>
                                    <View style={[style.list]}>
                                        <Text style={[style.r14, {}]}>Fifa 2020</Text>
                                        <View style={{ height: 6, width: 6, backgroundColor: Colors.red, borderRadius: 7, marginHorizontal: 12 }}></View>
                                        <Text style={[style.r12, { color: Colors.dis }]}>2min</Text>
                                    </View>
                                    <Text style={[style.m14, { color: Colors.dis, marginTop: 5 }]}>You got a new achievement Scorer. </Text>
                                </View>
                                <Image source={require('../../../assets/image/s18.png')} resizeMode='stretch' style={{ height: 44, width: 56, }} />
                            </View>
                        </View>

                        <View style={[style.list, { marginTop: 15 }]}>
                            <View style={{ height: 52, width: 8, backgroundColor: '#8F92A120', borderRadius: 10 }}></View>
                            <View style={[style.box1, style.list, { flex: 1, marginLeft: -4, paddingVertical: 18 }]}>
                                <Image source={require('../../../assets/image/s19.png')} resizeMode='stretch' style={{ height: 32, width: 32, }} />
                                <View style={{ marginLeft: 12, flex: 1 }}>
                                    <View style={[style.list]}>
                                        <Text style={[style.r14, {}]}>Tao Yi</Text>
                                        <View style={{ height: 6, width: 6, backgroundColor: Colors.red, borderRadius: 7, marginHorizontal: 12 }}></View>
                                        <Text style={[style.r12, { color: Colors.dis }]}>2min</Text>
                                    </View>
                                    <Text style={[style.r14, { color: Colors.dis, marginTop: 5 }]}>started a live video </Text>
                                </View>
                                <Image source={require('../../../assets/image/s20.png')} resizeMode='stretch' style={{ height: 44, width: 56, }} />
                            </View>
                        </View>

                        <View style={[style.list, { marginTop: 15 }]}>
                            <View style={{ height: 52, width: 8, backgroundColor: '#8F92A120', borderRadius: 10 }}></View>
                            <View style={[style.box1, style.list, { flex: 1, marginLeft: -4, paddingVertical: 18 }]}>
                                <Image source={require('../../../assets/image/s13.png')} resizeMode='stretch' style={{ height: 32, width: 32, }} />
                                <View style={{ marginLeft: 12, flex: 1, marginRight: 7 }}>
                                    <Text style={[style.r14, {}]}>Cecilia Sharp</Text>
                                    <Text style={[style.m14, { color: Colors.dis, marginTop: 5 }]}>You have risen to the new level. Congratulations!</Text>
                                </View>
                                <View style={[style.box3, { justifyContent: 'center', alignItems: 'center' }]}>
                                    <Image source={require('../../../assets/image/s21.png')} resizeMode='stretch' style={{ height: 14, width: 17, }} />
                                </View>
                            </View>
                        </View>

                        <View style={[style.list, { marginTop: 15 ,marginBottom:20}]}>
                            <View style={{ height: 52, width: 8, backgroundColor: Colors.primary, borderRadius: 10 }}></View>
                            <View style={[style.box1, style.list, { flex: 1, marginLeft: -4, paddingVertical: 18 }]}>
                                <Image source={require('../../../assets/image/s22.png')} resizeMode='stretch' style={{ height: 32, width: 32, }} />
                                <View style={{ marginLeft: 12, flex: 1 }}>
                                    <View style={[style.list]}>
                                        <Text style={[style.r14, {}]}>Fifa 2020</Text>
                                        <View style={{ height: 6, width: 6, backgroundColor: Colors.red, borderRadius: 7, marginHorizontal: 12 }}></View>
                                        <Text style={[style.r12, { color: Colors.dis }]}>2min</Text>
                                    </View>
                                    <Text style={[style.m14, { color: Colors.dis, marginTop: 5 }]}>He's been charged for $150. You can continue shopping.</Text>
                                </View>
                                <View style={[style.box3, { justifyContent: 'center', alignItems: 'center' }]}>
                                    <Image source={require('../../../assets/image/s23.png')} resizeMode='stretch' style={{ height: 17, width: 17, }} />
                                </View>
                            </View>
                        </View>

                    </ScrollView>
                </View>
            </KeyboardAvoidingView>
        </SafeAreaView>
    )
}