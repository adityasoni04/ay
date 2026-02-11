import { View, Dimensions, Text, SafeAreaView, Modal, TextInput, StatusBar, TouchableOpacity, Image, ScrollView, KeyboardAvoidingView, ImageBackground } from 'react-native'
import React, { useState, useContext } from 'react'
import style from '../../theme/style';
import { Colors } from '../../theme/color';
import { useNavigation } from '@react-navigation/native';
import { AppBar, HStack } from '@react-native-material/core';
import Icon from 'react-native-vector-icons/Ionicons';

const width = Dimensions.get('screen').width
const height = Dimensions.get('screen').height

export default function Detail() {
    const navigation = useNavigation();
    const [visible, setVisible] = useState(false);

    return (
        <SafeAreaView style={[style.area, {}]}>
            <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : null} >
                <ImageBackground source={require('../../../assets/image/s32.png')} resizeMode='stretch' style={{ height: height / 2 }} >
                    <AppBar
                        elevation={0}
                        style={{ backgroundColor: 'transparent', marginHorizontal: 18, marginTop: 20 }}
                        leading={<TouchableOpacity onPress={() => navigation.navigate('MyTabs')}>
                            <Icon name='chevron-back' size={22} color={Colors.secondary} />
                        </TouchableOpacity>}
                        trailing={<HStack>
                            <Icon name='bookmark-outline' size={20} color={Colors.secondary} />
                            <Icon name='ellipsis-vertical' size={20} color={Colors.secondary} style={{ marginLeft: 15 }} />
                        </HStack>}
                    />
                </ImageBackground>

                <View style={[style.main, { backgroundColor: Colors.txt, marginTop: -130 }]}>
                    <ScrollView showsVerticalScrollIndicator={false} style={{ marginTop: 15 }}>

                        <View style={[style.list, {}]}>
                            <View style={{ flex: 1 }}>
                                <View style={[style.list]}>
                                    <Image source={require('../../../assets/image/s33.png')} resizeMode='stretch' style={{ height: 56, width: 56, }} />
                                    <View style={{ marginLeft: 12, flex: 1 }}>
                                        <Text style={[style.r22, { color: Colors.secondary }]}>Overwatch</Text>
                                        <Text style={[style.r12, { color: Colors.secondary }]}>Develop: Dear Villaega</Text>
                                    </View>
                                </View>
                                <View style={[style.list, { marginTop: 10 }]}>
                                    <TouchableOpacity onPress={() => navigation.navigate('Following')} style={[style.chip1, { height: 32, width: 72, }]}>
                                        <Text style={[style.r12, { color: Colors.primary }]}>+Follow</Text>
                                    </TouchableOpacity>
                                    <View style={[style.box2, { marginLeft: 10, backgroundColor: Colors.primary, paddingVertical: 10, borderRadius: 8 }]}>
                                        <Text style={[style.r12, { color: Colors.secondary }]}>Install   90 MB</Text>
                                    </View>
                                </View>
                            </View>
                            <TouchableOpacity onPress={() => navigation.navigate('Review')}
                                style={[style.icon, { height: 56, width: 56, backgroundColor: Colors.red, borderRadius: 28 }]}>
                                <Icon name='star-outline' size={18} color={Colors.secondary} />
                                <Text style={[style.r14, { color: Colors.secondary }]}>4.8 </Text>
                            </TouchableOpacity>
                        </View>

                        <View style={[style.list, { justifyContent: 'space-around', marginTop: 20 }]}>
                            <View style={{ alignItems: 'center' }}>
                                <Text style={[style.r22, { color: Colors.secondary }]}>#45</Text>
                                <Text style={[style.r12, { color: Colors.secondary, marginTop: 3 }]}>Top trending</Text>
                            </View>
                            <View style={{ alignItems: 'center' }}>
                                <Text style={[style.r22, { color: Colors.secondary }]}>6M+</Text>
                                <Text style={[style.r12, { color: Colors.secondary, marginTop: 3 }]}>Installs</Text>
                            </View>
                            <View style={{ alignItems: 'center' }}>
                                <Text style={[style.r22, { color: Colors.secondary }]}>4,6M+</Text>
                                <Text style={[style.r12, { color: Colors.secondary, marginTop: 3 }]}>Followers</Text>
                            </View>
                        </View>

                        <View style={[style.divider, { backgroundColor: Colors.bg }]}></View>

                        <Text style={[style.r16, { color: Colors.secondary, marginTop: 10 }]}>Introduce</Text>
                        <Text style={[style.r14, { color: Colors.secondary, marginTop: 5 }]}>Overwatch has developed quite a fan art following.... - Page 96 - NeoGAF <Text style={[style.r14, { color: Colors.pur }]}>More</Text></Text>

                        <Text style={[style.r16, { color: Colors.secondary, marginTop: 20 }]}>Game screenshots</Text>

                        <View style={{ marginTop: 10, marginBottom: 20 }}>
                            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                                <TouchableOpacity onPress={() => setVisible(true)}>
                                    <Image source={require('../../../assets/image/s34.png')} resizeMode='stretch' style={{ height: height / 6, width: width / 1.6, }} />
                                </TouchableOpacity>
                                <TouchableOpacity onPress={() => setVisible(true)}>
                                    <Image source={require('../../../assets/image/s35.png')} resizeMode='stretch' style={{ height: height / 6, width: width / 1.6, marginLeft: 10 }} />
                                </TouchableOpacity>
                            </ScrollView>
                        </View>

                    </ScrollView>
                </View>
                <Modal transparent={true}
                    visible={visible}>
                    <TouchableOpacity onPress={() => setVisible(false)} style={{
                        
                        // width: width,
                        flex: 1,
                        backgroundColor: '#000000aa',
                        transparent: 'true',
                    }}>
                        <View style={[style.modalcontainer, { backgroundColor: Colors.bg, width: width - 40, marginVertical: 170, paddingHorizontal: 0, paddingTop: 0, borderRadius: 50 }]}>

                            <ImageBackground source={require('../../../assets/image/s91.png')} resizeMode='stretch' style={{ height: 480, padding: 20 }} >
                                <Text style={[style.apptitle, { color: Colors.bg }]}>Destiny 2 Screenshoot</Text>
                                <View style={{ justifyContent: 'flex-end' ,flex:1}}>
                                    <Image source={require('../../../assets/image/a107.png')} resizeMode='stretch' style={{ height: 40, width: 40, alignSelf: 'center' }} />

                                    <View style={[style.box2, { marginTop: 15 }]}>
                                        <View style={{ height: 6, width: width / 1.35, borderRadius: 4, backgroundColor: Colors.bord, marginTop: 10 }}>
                                            <View style={{ height: 6, backgroundColor: Colors.primary, borderRadius: 4, width: width / 3 }}></View>
                                        </View>
                                        <View style={[style.list1, { marginTop: 15 }]}>
                                            <Image source={require('../../../assets/image/s67.png')} resizeMode='stretch' style={{ height: 18, width: 18, }} />
                                            <Image source={require('../../../assets/image/a108.png')} resizeMode='stretch' style={{ height: 35, width: 35, }} />
                                            <Icon name='pause-circle-outline' size={23} color={Colors.dis} />
                                            <Image source={require('../../../assets/image/a109.png')} resizeMode='stretch' style={{ height: 35, width: 35, }} />
                                            <Icon name='images-outline' size={21} color={Colors.dis} />
                                        </View>
                                    </View>

                                    <View style={[style.list, { marginTop: 20 }]}>
                                        <Image source={require('../../../assets/image/a103.png')} resizeMode='stretch' style={{ height: 75, width: 75, }} />
                                        <Image source={require('../../../assets/image/a104.png')} resizeMode='stretch' style={{ height: 75, width: 75, }} />
                                        <Image source={require('../../../assets/image/a105.png')} resizeMode='stretch' style={{ height: 75, width: 75, }} />
                                        <Image source={require('../../../assets/image/a106.png')} resizeMode='stretch' style={{ height: 75, width: 75, }} />
                                    </View>

                                </View>
                            </ImageBackground>

                        </View>
                    </TouchableOpacity>
                </Modal>
            </KeyboardAvoidingView>
        </SafeAreaView>
    )
}