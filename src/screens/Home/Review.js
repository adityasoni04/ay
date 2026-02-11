import { View, Dimensions, Text, SafeAreaView, Modal, TextInput, StatusBar, TouchableOpacity, Image, ScrollView, KeyboardAvoidingView, ImageBackground } from 'react-native'
import React, { useState, useContext } from 'react'
import style from '../../theme/style';
import { Colors } from '../../theme/color';
import { useNavigation } from '@react-navigation/native';
import { AppBar, HStack } from '@react-native-material/core';
import Icon from 'react-native-vector-icons/Ionicons';

const width = Dimensions.get('screen').width
const height = Dimensions.get('screen').height

export default function Review() {
    const navigation = useNavigation();
    const [visible, setVisible] = useState(false);
    return (
        <SafeAreaView style={[style.area, { backgroundColor: Colors.txt }]}>
            <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : null} >

                <AppBar
                    elevation={0}
                    color={Colors.txt}
                    style={{ marginHorizontal: 20, marginTop: 12 }}
                    title={<View style={[style.list]}>
                        <Image source={require('../../../assets/image/s36.png')} resizeMode='stretch' style={{ height: 32, width: 32, }} />
                        <Text style={[style.r16, { color: Colors.secondary, marginLeft: 7 }]}>Overwatch</Text>
                    </View>}
                    leading={<TouchableOpacity onPress={() => navigation.navigate('Detail')}>
                        <Icon name='chevron-back' size={24} color={Colors.secondary} />
                    </TouchableOpacity>}
                    trailing={<TouchableOpacity onPress={() => setVisible(true)}
                        style={[style.chip1, { height: 32, width: 100, backgroundColor: Colors.primary }]}>
                        <Text style={[style.r12, { color: Colors.secondary }]}>Install</Text>
                    </TouchableOpacity>}
                />

                <Modal transparent={true}
                    visible={visible}>
                    <TouchableOpacity onPress={() => setVisible(false)} style={{
                        // width: width,
                        flex: 1,
                        backgroundColor: '#000000aa',
                        transparent: 'true',
                    }}>
                        <View style={[style.modalcontainer, { backgroundColor: Colors.bg, width: width - 40, marginVertical: 80 }]}>

                            <View style={[style.list, { marginTop: 12 }]}>
                                <Image source={require('../../../assets/image/s38.png')} resizeMode='stretch' style={{ height: 15, width: 15, }} />
                                <Text style={[style.r16, { marginLeft: 12, flex: 1 }]}>Filter </Text>
                            </View>

                            <Text style={[style.r14, {color:Colors.dis, marginTop: 15 }]}>All review </Text>

                            <Text style={[style.r14, { color: Colors.dis, marginTop: 15 }]}>Recommended ( 4stars - 5stars)</Text>

                            <Text style={[style.r14, { color: Colors.dis, marginTop: 5 }]}>General ( 3stars) </Text>
                            <Text style={[style.r14, { color: Colors.dis, marginTop: 15 }]}>Not recommended ( 1 star - 2 stars )</Text>

                            <Text style={[style.r14, { color: Colors.dis, marginTop: 15 }]}>Game duration </Text>

                            <Text style={[style.r14, { marginTop: 15 ,color:Colors.dis}]}>Same device  </Text>

                            <View style={[style.list, { marginTop: 15 }]}>
                                <Image source={require('../../../assets/image/s39.png')} resizeMode='stretch' style={{ height: 15, width: 15, }} />
                                <Text style={[style.r16, { marginLeft: 12, flex: 1 }]}>Sort </Text>
                            </View>

                            <Text style={[style.r14, { color: Colors.dis, marginTop: 10}]}>Recommended </Text>

                            <Text style={[style.r14, { color: Colors.dis, marginTop: 10 }]}>Lastest </Text>

                            <Text style={[style.r14, { color: Colors.dis,marginTop: 10 }]}>Hot  </Text>

                            <View style={[style.list, { marginTop: 15 }]}>
                                <Image source={require('../../../assets/image/s40.png')} resizeMode='stretch' style={{ height: 14, width: 15, }} />
                                <Text style={[style.r16, { marginLeft: 12, flex: 1 }]}>Address </Text>
                            </View>

                            <Text style={[style.r14, { color: Colors.dis, marginTop: 10}]}>Local reviews </Text>

                            <Text style={[style.r14, { color: Colors.dis,marginTop: 10 }]}>Other Country/ region reviews   </Text>

                        </View>
                    </TouchableOpacity>
                </Modal>

                <View style={[style.main, { borderTopLeftRadius: 20, borderTopRightRadius: 20, marginTop: 10 }]}>
                    <ScrollView showsVerticalScrollIndicator={false} style={{ marginTop: 15 }}>

                        <View style={[style.box2, style.shadow, { margin: 5 }]}>
                            <View style={[style.list]}>
                                <Text style={[style.r14, { flex: 1 }]}>Review <Text style={[style.r12, { color: Colors.dis }]}>(343) </Text></Text>
                                <Text style={[style.r14, { flex: 1 }]}>Forum  <Text style={[style.r12, { color: Colors.dis }]}>(23) </Text></Text>
                            </View>
                            <View style={[style.list, { marginTop: 15 }]}>
                                <View style={[style.list, { flex: 0.5 }]}>
                                    <View style={[style.icon, { height: 48, width: 48, backgroundColor: Colors.red, borderRadius: 28 }]}>
                                        <Icon name='star-outline' size={18} color={Colors.secondary} />
                                    </View>
                                    <Text style={[style.r22, { color: Colors.red, marginLeft: 7 }]}>4.4 </Text>
                                </View>
                                <View style={{ flex: 1, marginLeft: 10 }}>
                                    <View style={[style.list]}>
                                        <Text style={[style.r10, { color: Colors.dis }]}>5</Text>
                                        <Icon name='star-outline' size={16} color={Colors.dis} style={{ marginHorizontal: 7 }} />
                                        <View style={{ height: 6, backgroundColor: '#8F92A120', borderRadius: 12, flex: 1 }}>
                                            <View style={{ height: 6, borderRadius: 10, backgroundColor: Colors.red, width: width / 6 }}></View>
                                        </View>
                                    </View>
                                    <View style={[style.list, { marginTop: 3 }]}>
                                        <Text style={[style.r10, { color: Colors.dis }]}>4</Text>
                                        <Icon name='star-outline' size={16} color={Colors.dis} style={{ marginHorizontal: 7 }} />
                                        <View style={{ height: 6, backgroundColor: '#8F92A120', borderRadius: 12, flex: 1 }}>
                                            <View style={{ height: 6, borderRadius: 10, backgroundColor: Colors.red, width: width / 4 }}></View>
                                        </View>
                                    </View>
                                    <View style={[style.list, { marginTop: 3 }]}>
                                        <Text style={[style.r10, { color: Colors.dis }]}>3</Text>
                                        <Icon name='star-outline' size={16} color={Colors.dis} style={{ marginHorizontal: 7 }} />
                                        <View style={{ height: 6, backgroundColor: '#8F92A120', borderRadius: 12, flex: 1 }}>
                                            <View style={{ height: 6, borderRadius: 10, backgroundColor: Colors.red, width: width / 98 }}></View>
                                        </View>
                                    </View>
                                    <View style={[style.list, { marginTop: 3 }]}>
                                        <Text style={[style.r10, { color: Colors.dis }]}>2</Text>
                                        <Icon name='star-outline' size={16} color={Colors.dis} style={{ marginHorizontal: 7 }} />
                                        <View style={{ height: 6, backgroundColor: '#8F92A120', borderRadius: 12, flex: 1 }}>
                                            <View style={{ height: 6, borderRadius: 10, backgroundColor: Colors.red, width: width / 99 }}></View>
                                        </View>
                                    </View>
                                    <View style={[style.list, { marginTop: 3 }]}>
                                        <Text style={[style.r10, { color: Colors.dis }]}>1</Text>
                                        <Icon name='star-outline' size={16} color={Colors.dis} style={{ marginHorizontal: 7 }} />
                                        <View style={{ height: 6, backgroundColor: '#8F92A120', borderRadius: 12, flex: 1 }}>
                                            <View style={{ height: 6, borderRadius: 10, backgroundColor: Colors.red, width: width / 98 }}></View>
                                        </View>
                                    </View>
                                </View>
                            </View>
                            <Text style={[style.r12, { color: Colors.pur, textAlign: 'center', marginTop: 15 }]}>Click to post your review</Text>
                        </View>

                        <Text style={[style.r16, { marginTop: 20 }]}>All review </Text>

                        <View style={[style.box1, { marginTop: 12 }]}>
                            <View style={[style.list]}>
                                <Image source={require('../../../assets/image/s37.png')} resizeMode='stretch' style={{ height: 38, width: 38, }} />
                                <View style={{ marginLeft: 10, flex: 1 }}>
                                    <Text style={[style.r14]}>Marleah Eagleston</Text>
                                    <Text style={[style.r12, { color: Colors.dis }]}>4 hour ago </Text>
                                </View>
                                <Icon name='ellipsis-vertical' size={24} color={Colors.txt} />
                            </View>
                            <View style={[style.list, { justifyContent: 'space-evenly', marginTop: 10 }]}>
                                <Icon name='star-outline' size={25} color={Colors.red} />
                                <Icon name='star-outline' size={25} color={Colors.red} />
                                <Icon name='star-outline' size={25} color={Colors.red} />
                                <Icon name='star-outline' size={25} color={Colors.red} />
                                <Icon name='star-outline' size={25} color={Colors.dis} />
                            </View>
                            <Text style={[style.m14, { color: Colors.dis, marginTop: 15 }]}>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s…</Text>
                            <Text style={[style.r12, { color: Colors.pur, marginTop: 10 }]}>6 replpy comment</Text>
                        </View>

                        <View style={[style.box1, { marginTop: 15, marginBottom: 20 }]}>
                            <View style={[style.list]}>
                                <Image source={require('../../../assets/image/s37.png')} resizeMode='stretch' style={{ height: 38, width: 38, }} />
                                <View style={{ marginLeft: 10, flex: 1 }}>
                                    <Text style={[style.r14]}>Marleah Eagleston</Text>
                                    <Text style={[style.r12, { color: Colors.dis }]}>Yesterday </Text>
                                </View>
                                <Icon name='ellipsis-vertical' size={24} color={Colors.txt} />
                            </View>
                            <View style={[style.list, { justifyContent: 'space-evenly', marginTop: 10 }]}>
                                <Icon name='star-outline' size={25} color={Colors.red} />
                                <Icon name='star-outline' size={25} color={Colors.red} />
                                <Icon name='star-outline' size={25} color={Colors.red} />
                                <Icon name='star-outline' size={25} color={Colors.red} />
                                <Icon name='star-outline' size={25} color={Colors.dis} />
                            </View>
                            <Text style={[style.m14, { color: Colors.dis, marginTop: 15 }]}>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s…</Text>
                            <Text style={[style.r12, { color: Colors.pur, marginTop: 10 }]}>6 replpy comment</Text>
                        </View>

                    </ScrollView>
                </View>

            </KeyboardAvoidingView>
        </SafeAreaView>
    )
}