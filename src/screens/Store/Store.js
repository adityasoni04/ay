import { View, Dimensions, Text, SafeAreaView, Modal, TextInput, StatusBar, TouchableOpacity, Image, ScrollView, KeyboardAvoidingView, ImageBackground } from 'react-native'
import React, { useState, useContext } from 'react'
import style from '../../theme/style';
import { Colors } from '../../theme/color';
import { useNavigation } from '@react-navigation/native';
import { AppBar, HStack } from '@react-native-material/core';
import Icon from 'react-native-vector-icons/Ionicons';

const width = Dimensions.get('screen').width
const height = Dimensions.get('screen').height

export default function Store() {
    const navigation = useNavigation();
    const [s1, sets1] = useState(false);
    const [s2, sets2] = useState(false);
    const [s3, sets3] = useState(false);
    const [s4, sets4] = useState(true);
    return (
        <SafeAreaView style={[style.area,]}>
            <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : null} >
                <View style={[style.main, { marginTop: 10, }]}>

                    <AppBar
                        elevation={0}
                        color={Colors.bg}
                        title={<Text style={[style.r22, { color: Colors.primary }]}>Game Lab</Text>}
                        leading={<Image source={require('../../../assets/image/s3.png')} resizeMode='stretch' style={{ height: 39, width: 39, }} />}
                        trailing={<HStack>
                            <Image source={require('../../../assets/image/s6.png')} resizeMode='stretch' style={{ height: 24, width: 24, }} />
                            <Icon name='notifications-outline' size={24} color={Colors.txt} style={{ marginLeft: 7 }} />
                        </HStack>}
                    />

                    <View style={[style.list1, { marginTop: 10 }]}>
                        <TouchableOpacity onPress={() => { sets1(true), sets2(false), sets3(false), sets4(false) }}>
                            <Text style={[style.r14, { color: s1 ? Colors.pur : Colors.dis }]}>New </Text>
                        </TouchableOpacity>
                        <TouchableOpacity onPress={() => { sets1(false), sets2(true), sets3(false), sets4(false) }}>
                            <Text style={[style.r14, { color: s2 ? Colors.pur : Colors.dis }]}>Hot</Text>
                        </TouchableOpacity>
                        <TouchableOpacity onPress={() => { sets1(false), sets2(false), sets3(true), sets4(false) }}>
                            <Text style={[style.r14, { color: s3 ? Colors.pur : Colors.dis }]}>Voucher</Text>
                        </TouchableOpacity>
                        <TouchableOpacity onPress={() => { sets1(false), sets2(false), sets3(false), sets4(true) }}>
                            <Text style={[style.r14, { color: s4 ? Colors.pur : Colors.dis }]}>Best Seller</Text>
                        </TouchableOpacity>
                        <View style={[style.icon1, { height: 32, width: 32, backgroundColor: Colors.red }]}>
                            <Icon name='grid-outline' size={15} color={Colors.secondary} />
                        </View>
                    </View>

                    <ScrollView showsVerticalScrollIndicator={false} style={{ marginTop: 15 }}>

                        {
                            s4 ?
                                <View>

                                    <View >
                                        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                                            <ImageBackground source={require('../../../assets/image/s81.png')} resizeMode='stretch' style={{ height: height / 2.8, width: width / 1.6, padding: 20 }} >
                                                <View style={[style.chip1, { height: 32, width: 96, backgroundColor: Colors.secondary }]}>
                                                    <Text style={[style.r12, { color: Colors.pur }]}>Best seller</Text>
                                                </View>
                                                <Text style={[style.r22, { color: Colors.secondary, marginTop: 5 }]}>Type something</Text>
                                                <Text style={[style.r14, { color: Colors.secondary, marginTop: 5 }]}>500.000 player </Text>
                                            </ImageBackground>
                                            <ImageBackground source={require('../../../assets/image/s82.png')} resizeMode='stretch' style={{ height: height / 2.8, width: width / 1.6, padding: 20, marginLeft: 12 }} >
                                                <View style={[style.chip1, { height: 32, width: 96, backgroundColor: Colors.secondary }]}>
                                                    <Text style={[style.r12, { color: Colors.pur }]}>Best seller</Text>
                                                </View>
                                                <Text style={[style.r22, { color: Colors.secondary, marginTop: 5 }]}>Type something</Text>
                                                <Text style={[style.r14, { color: Colors.secondary, marginTop: 5 }]}>500.000 player </Text>
                                            </ImageBackground>
                                        </ScrollView>
                                    </View>

                                    <Text style={[style.r16, { marginTop: 15 }]}>Best of the week </Text>

                                    <View style={[style.list, { marginTop: 15 }]}>
                                        <Image source={require('../../../assets/image/s83.png')} resizeMode='stretch' style={{ height: 68, width: 68, }} />
                                        <View style={{ marginLeft: 10, flex: 1 }}>
                                            <View style={[style.list]}>
                                                <Text style={[style.r14, { color: Colors.dis }]}>4000 sale </Text>
                                                <View style={[style.icon, { height: 6, width: 6, backgroundColor: Colors.primary, marginHorizontal: 7 }]}></View>
                                                <Text style={[style.r14, { color: Colors.dis }]}>Top 50 best seller</Text>
                                            </View>
                                            <View style={[style.list, { marginTop: 7 }]}>
                                                <Text style={[style.r12, { color: Colors.dis }]}>#action </Text>
                                                <Text style={[style.r12, { color: Colors.dis, marginLeft: 7 }]}>#adventure </Text>
                                                <Text style={[style.r12, { color: Colors.dis, marginLeft: 7 }]}>#horror </Text>
                                            </View>
                                        </View>
                                    </View>

                                    <View style={[style.list, { marginTop: 15, marginBottom: 20 }]}>
                                        <Image source={require('../../../assets/image/s84.png')} resizeMode='stretch' style={{ height: 68, width: 68, }} />
                                        <View style={{ marginLeft: 10, flex: 1 }}>
                                            <View style={[style.list]}>
                                                <Text style={[style.r14, { color: Colors.dis }]}>4000 sale </Text>
                                                <View style={[style.icon, { height: 6, width: 6, backgroundColor: Colors.primary, marginHorizontal: 7 }]}></View>
                                                <Text style={[style.r14, { color: Colors.dis }]}>Top 50 best seller</Text>
                                            </View>
                                            <View style={[style.list, { marginTop: 7 }]}>
                                                <Text style={[style.r12, { color: Colors.dis }]}>#action </Text>
                                                <Text style={[style.r12, { color: Colors.dis, marginLeft: 7 }]}>#adventure </Text>
                                                <Text style={[style.r12, { color: Colors.dis, marginLeft: 7 }]}>#horror </Text>
                                            </View>
                                        </View>
                                    </View>

                                </View>
                                : null
                        }

                        {
                            s2 ?
                                <View>

                                    <ImageBackground source={require('../../../assets/image/s85.png')} resizeMode='stretch' style={{ height: height / 4, width: width - 40, padding: 15 }} >
                                        <View style={[style.chip1, { height: 32, width: 96, backgroundColor: Colors.primary, alignSelf: 'flex-end' }]}>
                                            <Text style={[style.r12, { color: Colors.secondary }]}>Install now</Text>
                                        </View>
                                        <Text style={[style.b16, { color: Colors.secondary, marginTop: 15 }]}>Titan Fall 2 Ultimate Edition</Text>
                                        <Text style={[style.m12, { color: Colors.secondary, marginTop: 5 }]}>Lorem Ipsum is simply dummy text of the printing and typesetting industry.</Text>
                                    </ImageBackground>

                                    <View style={{ marginTop: 20, marginBottom: 20 }}>
                                        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                                            <ImageBackground source={require('../../../assets/image/s86.png')} resizeMode='stretch' style={{ height: height / 2.8, width: width / 1.6, padding: 12 }} >
                                                <Text style={[style.b16, { color: Colors.secondary, marginTop: 5 }]}>Titan Fall 2 Ultimate Edition</Text>
                                                <View style={[style.list, { marginTop: 5 }]}>
                                                    <Image source={require('../../../assets/image/s87.png')} resizeMode='stretch' style={{ height: 13, width: 13 }} />
                                                    <Text style={[style.r12, { color: Colors.secondary, marginLeft: 5 }]}>8.6 </Text>
                                                </View>
                                                <View style={{ position: 'absolute', bottom: 20 ,left:12}}>
                                                    <Image source={require('../../../assets/image/s89.png')} resizeMode='stretch' style={{ height: 32, width: 32 }} />
                                                    <Image source={require('../../../assets/image/s88.png')} resizeMode='stretch' style={{ height: 32, width: 32, marginTop: 10 }} />
                                                </View>
                                                <View style={[style.chip1, { height: 40, width: 100, backgroundColor: Colors.primary, position: 'absolute', bottom: 0, right: 0, borderRadius: 29, borderTopRightRadius: 0, }]}>
                                                    <Text style={[style.r12, { color: Colors.secondary }]}>Best seller</Text>
                                                </View>
                                            </ImageBackground>
                                            <ImageBackground source={require('../../../assets/image/s90.png')} resizeMode='stretch' style={{ height: height / 2.8, width: width / 1.6, padding: 12,marginLeft:12 }} >
                                                <Text style={[style.b16, { color: Colors.secondary, marginTop: 5 }]}>Titan Fall 2 Ultimate Edition</Text>
                                                <View style={[style.list, { marginTop: 5 }]}>
                                                    <Image source={require('../../../assets/image/s87.png')} resizeMode='stretch' style={{ height: 13, width: 13 }} />
                                                    <Text style={[style.r12, { color: Colors.secondary, marginLeft: 5 }]}>8.6 </Text>
                                                </View>
                                                <View style={{ position: 'absolute', bottom: 20 ,left:12}}>
                                                    <Image source={require('../../../assets/image/s89.png')} resizeMode='stretch' style={{ height: 32, width: 32 }} />
                                                    <Image source={require('../../../assets/image/s88.png')} resizeMode='stretch' style={{ height: 32, width: 32, marginTop: 10 }} />
                                                </View>
                                                <View style={[style.chip1, { height: 40, width: 100, backgroundColor: Colors.primary, position: 'absolute', bottom: 0, right: 0, borderRadius: 29, borderTopRightRadius: 0, }]}>
                                                    <Text style={[style.r12, { color: Colors.secondary }]}>Best seller</Text>
                                                </View>
                                            </ImageBackground>
                                        </ScrollView>
                                    </View>

                                </View>
                                : null
                        }
                    </ScrollView>

                </View>
            </KeyboardAvoidingView>
        </SafeAreaView>
    )
}