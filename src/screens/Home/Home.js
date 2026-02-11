import { View, Dimensions, Text, SafeAreaView, Modal, TextInput, StatusBar, TouchableOpacity, Image, ScrollView, KeyboardAvoidingView, ImageBackground } from 'react-native'
import React, { useState, useContext } from 'react'
import style from '../../theme/style';
import { Colors } from '../../theme/color';
import { useNavigation } from '@react-navigation/native';
import { AppBar, HStack } from '@react-native-material/core';
import Icon from 'react-native-vector-icons/Ionicons';

const width = Dimensions.get('screen').width
const height = Dimensions.get('screen').height

export default function Home() {
    const navigation = useNavigation();
    const [s1, sets1] = useState(false);
    const [s2, sets2] = useState(true);
    const [s3, sets3] = useState(false);
    const [s4, sets4] = useState(false);
    const [visible, setVisible] = useState(false)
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
                            <Image source={require('../../../assets/image/s6.png')} resizeMode='stretch' style={{ height: 20, width: 20, }} />
                            <TouchableOpacity onPress={() => navigation.navigate('Notify')}>
                                <Icon name='notifications-outline' size={24} color={Colors.txt} style={{ marginLeft: 7 }} />
                            </TouchableOpacity>
                        </HStack>}
                    />

                    <View style={[style.list1, { marginTop: 10 }]}>
                        <TouchableOpacity onPress={() => { sets1(true), sets2(false), sets3(false), sets4(false) }}>
                            <Text style={[style.r14, { color: s1 ? Colors.pur : Colors.dis }]}>News</Text>
                        </TouchableOpacity>
                        <TouchableOpacity onPress={() => { sets1(false), sets2(true), sets3(false), sets4(false) }}>
                            <Text style={[style.r14, { color: s2 ? Colors.pur : Colors.dis }]}>Ranking</Text>
                        </TouchableOpacity>
                        <TouchableOpacity onPress={() => { sets1(false), sets2(false), sets3(true), sets4(false) }}>
                            <Text style={[style.r14, { color: s3 ? Colors.pur : Colors.dis }]}>Trending</Text>
                        </TouchableOpacity>
                        <TouchableOpacity onPress={() => { sets1(false), sets2(false), sets3(false), sets4(true) }}>
                            <Text style={[style.r14, { color: s4 ? Colors.pur : Colors.dis }]}>Livestream</Text>
                        </TouchableOpacity>
                        <View style={[style.icon1, { height: 32, width: 32, backgroundColor: Colors.pur }]}>
                            <Icon name='grid-outline' size={15} color={Colors.secondary} />
                        </View>
                    </View>

                    <ScrollView showsVerticalScrollIndicator={false} style={{ marginTop: 15 }}>

                        {
                            s2 ?
                                <View>
                                    <TouchableOpacity onPress={()=>navigation.navigate('Detail')} 
                                    style={[style.box2, style.shadow, { margin: 5, padding: 0, borderRadius: 26, marginTop: 15 }]}>
                                        <Image source={require('../../../assets/image/s7.png')} resizeMode='stretch' style={{ height: height / 3, width: width / 1.16, }} />
                                        <View style={[style.list, { padding: 12, justifyContent: 'space-around' }]}>
                                            <View style={{ alignItems: 'center' }}>
                                                <Text style={[style.r14]}>Lv</Text>
                                                <Text style={[style.r22, { color: Colors.red, marginTop: 5 }]}>56</Text>
                                            </View>
                                            <View style={{ alignItems: 'center' }}>
                                                <Text style={[style.r14]}>Rank</Text>
                                                <Text style={[style.r22, { color: Colors.red, marginTop: 5 }]}>4309</Text>
                                            </View>
                                            <View style={{ alignItems: 'center' }}>
                                                <Text style={[style.r14]}>KDA</Text>
                                                <Text style={[style.r22, { color: Colors.red, marginTop: 5 }]}>8.9</Text>
                                            </View>
                                        </View>
                                    </TouchableOpacity>
                                    <TouchableOpacity onPress={()=>navigation.navigate('Detail')} 
                                    style={[style.box2, style.shadow, { margin: 5, padding: 0, borderRadius: 26, marginTop: 20, marginBottom: 20 }]}>
                                        <Image source={require('../../../assets/image/s8.png')} resizeMode='stretch' style={{ height: height / 3, width: width / 1.16, }} />
                                        <View style={[style.list, { padding: 12, justifyContent: 'space-around' }]}>
                                            <View style={{ alignItems: 'center' }}>
                                                <Text style={[style.r14]}>Lv</Text>
                                                <Text style={[style.r22, { color: Colors.red, marginTop: 5 }]}>56</Text>
                                            </View>
                                            <View style={{ alignItems: 'center' }}>
                                                <Text style={[style.r14]}>Rank</Text>
                                                <Text style={[style.r22, { color: Colors.red, marginTop: 5 }]}>4309</Text>
                                            </View>
                                            <View style={{ alignItems: 'center' }}>
                                                <Text style={[style.r14]}>KDA</Text>
                                                <Text style={[style.r22, { color: Colors.red, marginTop: 5 }]}>8.9</Text>
                                            </View>
                                        </View>
                                    </TouchableOpacity>
                                </View>
                                : null
                        }

                        {
                            s1 ?
                                <View>
                                    <TouchableOpacity onPress={()=>navigation.navigate('Overview')}>
                                        <Image source={require('../../../assets/image/s9.png')} resizeMode='stretch' style={{ height: height / 4, width: width - 40, }} />
                                    </TouchableOpacity>
                                    <TouchableOpacity onPress={() => setVisible(true)}>
                                        <Image source={require('../../../assets/image/s10.png')} resizeMode='stretch' style={{ height: height / 2.5, width: width - 40, marginTop: 20 }} />
                                    </TouchableOpacity>
                                    <Modal transparent={true}
                                        visible={visible}>
                                        <View style={{
                                            // width: width,
                                            flex: 1,
                                            backgroundColor: '#000000aa',
                                            transparent: 'true',
                                        }}>
                                            <View style={[style.modalcontainer, { backgroundColor: Colors.bg, width: width - 40,marginVertical:120 }]}>

                                                <Text style={[style.b16, { textAlign: 'center', marginTop: 15 }]}>Summary of privacy protection guidelines</Text>

                                                <Text style={[style.r22, { color: Colors.txt, marginTop: 15 }]}>Privacy Policy</Text>

                                                <Text style={[style.r12, { color: Colors.dis, marginTop: 15 }]}>Last up date: March 4, 2020</Text>
                                                <Text style={[style.r12, { color: Colors.dis, marginTop: 10 }]}>Effective date: March 4, 2020</Text>

                                                <Text style={[style.m12, { color: Colors.dis, marginTop: 5 }]}>This privacy Policy is intened for helping you understand what information we will collect, why we collect it, and how you mannage your ìnomation </Text>

                                                <Text style={[style.r12, { marginTop: 7 }]}>The information we collect </Text>

                                                <Text style={[style.m12, { color: Colors.dis, marginTop: 10 }]}>Based of the principles of legality, propemess and nêcsssity, we collect only the information nêcssary to enable the product features</Text>

                                                <Text style={[style.b12, { color: Colors.pur, marginTop: 5 }]}>The information you offer when using your accout </Text>

                                                <Text style={[style.b12, { marginTop: 5 }]}>The information you offer when using your accout </Text>

                                                <View style={[style.list, { marginTop: 30 }]}>
                                                    <TouchableOpacity onPress={() => { setVisible(false) }}
                                                        style={[style.chip, {backgroundColor:'#8F92A120',height:40,}]}>
                                                        <Text style={[style.r12, { }]}>Disagree</Text>
                                                    </TouchableOpacity>
                                                    <TouchableOpacity onPress={() => { setVisible(false) }}
                                                        style={[style.chip, {height:40,backgroundColor:Colors.primary,marginLeft:10}]}>
                                                        <Text style={[style.r12, { color: Colors.secondary }]}>Agree</Text>
                                                    </TouchableOpacity>
                                                </View>


                                            </View>
                                        </View>
                                    </Modal>

                                </View>
                                : null
                        }

                        {
                            s4 ?
                                <View>

                                    <View style={[style.list]}>
                                        <Icon name='videocam-outline' size={22} color={Colors.txt} />
                                        <Text style={[style.r16, { marginLeft: 10 }]}>Live </Text>
                                    </View>

                                    <View style={{ marginTop: 15 }}>
                                        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                                            <View style={[style.shadow, style.box2, { margin: 5, marginBottom: 15 }]}>
                                                <ImageBackground source={require('../../../assets/image/s24.png')} resizeMode='stretch' style={{ height: height / 6, width: width / 1.6, padding: 15 }} >
                                                    <View style={[style.icon1, { height: 20, backgroundColor: Colors.red }]}>
                                                        <Text style={[style.r12, { color: Colors.secondary }]}>Live</Text>
                                                    </View>
                                                    <View style={[style.chip1, { position: 'absolute', bottom: 12, left: 12, backgroundColor: '#00000020' }]}>
                                                        <Text style={[style.r12, { color: Colors.secondary }]}>66.7k views</Text>
                                                    </View>
                                                </ImageBackground>
                                                <View style={[style.list, { marginTop: 15 }]}>
                                                    <Image source={require('../../../assets/image/s25.png')} resizeMode='stretch' style={{ height: 40, width: 40, }} />
                                                    <View style={{ marginLeft: 10, flex: 1 }}>
                                                        <Text style={[style.r14]}>LCK Global</Text>
                                                        <Text style={[style.r12, { color: Colors.dis }]}>League of legends</Text>
                                                    </View>
                                                    <Icon name='ellipsis-vertical' size={24} color={Colors.dis} />
                                                </View>
                                            </View>
                                            <View style={[style.shadow, style.box2, { margin: 5, marginLeft: 10, marginBottom: 15 }]}>
                                                <ImageBackground source={require('../../../assets/image/s26.png')} resizeMode='stretch' style={{ height: height / 6, width: width / 1.6, padding: 15 }} >
                                                    <View style={[style.icon1, { height: 20, backgroundColor: Colors.red }]}>
                                                        <Text style={[style.r12, { color: Colors.secondary }]}>Live</Text>
                                                    </View>
                                                    <View style={[style.chip1, { position: 'absolute', bottom: 12, left: 12, backgroundColor: '#00000020' }]}>
                                                        <Text style={[style.r12, { color: Colors.secondary }]}>66.7k views</Text>
                                                    </View>
                                                </ImageBackground>
                                                <View style={[style.list, { marginTop: 15 }]}>
                                                    <Image source={require('../../../assets/image/s27.png')} resizeMode='stretch' style={{ height: 40, width: 40, }} />
                                                    <View style={{ marginLeft: 10, flex: 1 }}>
                                                        <Text style={[style.r14]}>LCK Global</Text>
                                                        <Text style={[style.r12, { color: Colors.dis }]}>League of legends</Text>
                                                    </View>
                                                    <Icon name='ellipsis-vertical' size={24} color={Colors.dis} />
                                                </View>
                                            </View>
                                        </ScrollView>
                                    </View>

                                    <View style={[style.list, { marginTop: 10 }]}>
                                        <Image source={require('../../../assets/image/s28.png')} resizeMode='stretch' style={{ height: 12, width: 13, }} />
                                        <Text style={[style.r16, { marginLeft: 12 }]}>Recent </Text>
                                    </View>

                                    <View style={{ marginTop: 15 }}>
                                        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                                            <View style={[style.shadow, style.box2, { margin: 5, marginBottom: 15 }]}>
                                                <ImageBackground source={require('../../../assets/image/s29.png')} resizeMode='stretch' style={{ height: height / 6, width: width / 1.6, padding: 15 }} >
                                                    <Icon name='heart-outline' size={24} color={Colors.secondary} style={{ alignSelf: 'flex-end' }} />
                                                </ImageBackground>
                                                <View style={[style.list, { marginTop: 15 }]}>
                                                    <Image source={require('../../../assets/image/s30.png')} resizeMode='stretch' style={{ height: 40, width: 40, }} />
                                                    <View style={{ marginLeft: 10, flex: 1 }}>
                                                        <Text style={[style.r14]}>LCK Global</Text>
                                                        <Text style={[style.r12, { color: Colors.dis }]}>32.00k views</Text>
                                                    </View>
                                                    <Text style={[style.r12, { color: Colors.dis }]}>30 minute</Text>
                                                </View>
                                            </View>
                                            <View style={[style.shadow, style.box2, { margin: 5, marginLeft: 10, marginBottom: 15 }]}>
                                                <ImageBackground source={require('../../../assets/image/s31.png')} resizeMode='stretch' style={{ height: height / 6, width: width / 1.6, padding: 15 }} >
                                                    <Icon name='heart-outline' size={24} color={Colors.secondary} style={{ alignSelf: 'flex-end' }} />
                                                </ImageBackground>
                                                <View style={[style.list, { marginTop: 15 }]}>
                                                    <Image source={require('../../../assets/image/s27.png')} resizeMode='stretch' style={{ height: 40, width: 40, }} />
                                                    <View style={{ marginLeft: 10, flex: 1 }}>
                                                        <Text style={[style.r14]}>LCK Global</Text>
                                                        <Text style={[style.r12, { color: Colors.dis }]}>League of legends</Text>
                                                    </View>
                                                    <Text style={[style.r12, { color: Colors.dis }]}>30 minute</Text>
                                                </View>
                                            </View>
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