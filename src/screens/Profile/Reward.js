import { View, Text, ImageBackground, Modal, Dimensions, KeyboardAvoidingView, ScrollView, SafeAreaView, Image, TouchableOpacity, TextInput } from 'react-native'
import React, { useContext, useState } from 'react'
import { useNavigation } from '@react-navigation/native';
import style from '../../theme/style';
import { Colors } from '../../theme/color';
import { AppBar } from '@react-native-material/core';
import Icon from 'react-native-vector-icons/Ionicons';

const height = Dimensions.get('screen').height
const width = Dimensions.get('screen').width

export default function Reward() {
    const navigation = useNavigation();
    const [visible, setVisible] = useState(false)

    return (
        <SafeAreaView style={[style.area, { backgroundColor: Colors.bg }]}>
            <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : null}>
                <View style={[style.main, { backgroundColor: Colors.bg, marginTop: Platform.OS === 'ios' ? 10 : 0 }]}>

                    <AppBar
                        color={Colors.bg}
                        elevation={0}
                        centerTitle={true}
                        title='Reward'
                        titleStyle={[style.b12, {}]}
                        leading={<TouchableOpacity onPress={() => navigation.navigate('Info')} >
                            <Icon name='chevron-back' size={22} color={Colors.txt} />
                        </TouchableOpacity>}
                        trailing={<TouchableOpacity >
                            <Icon name='ellipsis-vertical' size={20} color={Colors.txt} />
                        </TouchableOpacity>}
                    />

                    <ScrollView showsVerticalScrollIndicator={false} style={{ marginTop: 10, }}>

                        <TouchableOpacity onPress={() => navigation.navigate('Gift')}>
                            <Image source={require('../../../assets/image/a13.png')} resizeMode='stretch' style={{ height: 124, width: width - 40 }}></Image>
                        </TouchableOpacity>

                        <TouchableOpacity onPress={() => setVisible(true)}>
                            <Text style={[style.b12, { color: Colors.pur, textAlign: 'center', marginTop: 15 }]}>Convert to coin</Text>
                        </TouchableOpacity>

                        <View style={[style.box1, style.list, { marginTop: 20 }]}>
                            <Image source={require('../../../assets/image/a14.png')} resizeMode='stretch' style={{ height: 80, width: 60 }}></Image>
                            <View style={{ flex: 1, marginLeft: 15 }}>
                                <Text style={[style.b14, {}]}>The Wizards </Text>
                                <Text style={[style.m14, { color: Colors.dis, marginTop: 2 }]}>29/56 Achievement</Text>
                                <View style={{ height: 6, width: width / 1.6, borderRadius: 4, backgroundColor: Colors.bord, marginTop: 10 }}>
                                    <View style={{ height: 6, backgroundColor: Colors.primary, borderRadius: 4, width: width / 2 }}></View>
                                </View>
                            </View>
                        </View>

                        <View style={[style.box1, style.list, { marginTop: 20 }]}>
                            <Image source={require('../../../assets/image/a15.png')} resizeMode='stretch' style={{ height: 80, width: 60 }}></Image>
                            <View style={{ flex: 1, marginLeft: 15 }}>
                                <Text style={[style.b14, {}]}>Hafe life: Alyx </Text>
                                <Text style={[style.m14, { color: Colors.dis, marginTop: 2 }]}>29/56 Achievement</Text>
                                <View style={{ height: 6, width: width / 1.6, borderRadius: 4, backgroundColor: Colors.bord, marginTop: 10 }}>
                                    <View style={{ height: 6, backgroundColor: Colors.primary, borderRadius: 4, width: width / 2 }}></View>
                                </View>
                            </View>
                        </View>

                        <View style={[style.box1, style.list, { marginTop: 20 }]}>
                            <Image source={require('../../../assets/image/a16.png')} resizeMode='stretch' style={{ height: 80, width: 60 }}></Image>
                            <View style={{ flex: 1, marginLeft: 15 }}>
                                <Text style={[style.b14, {}]}>DreamBack VR </Text>
                                <Text style={[style.m14, { color: Colors.dis, marginTop: 2 }]}>29/56 Achievement</Text>
                                <View style={{ height: 6, width: width / 1.6, borderRadius: 4, backgroundColor: Colors.bord, marginTop: 10 }}>
                                    <View style={{ height: 6, backgroundColor: Colors.primary, borderRadius: 4, width: width / 2 }}></View>
                                </View>
                            </View>
                        </View>

                        <View style={[style.box1, style.list, { marginTop: 20 }]}>
                            <Image source={require('../../../assets/image/a17.png')} resizeMode='stretch' style={{ height: 80, width: 60 }}></Image>
                            <View style={{ flex: 1, marginLeft: 15 }}>
                                <Text style={[style.b14, {}]}>DIRT RALLY EA Games</Text>
                                <Text style={[style.m14, { color: Colors.dis, marginTop: 2 }]}>29/56 Achievement</Text>
                                <View style={{ height: 6, width: width / 1.6, borderRadius: 4, backgroundColor: Colors.bord, marginTop: 10 }}>
                                    <View style={{ height: 6, backgroundColor: Colors.primary, borderRadius: 4, width: width / 2 }}></View>
                                </View>
                            </View>
                        </View>

                    </ScrollView>
                    <Modal transparent={true}
                        visible={visible}>
                        <View style={{
                            // width: width,
                            flex: 1,
                            backgroundColor: '#000000aa',
                            transparent: 'true'
                        }}>
                            <View style={[style.modalcontainer, { backgroundColor: Colors.bg, width: width - 60, marginVertical: 170 }]}>
                                <View style={{ marginTop: 30, marginHorizontal: 20 }}>
                                    <Image source={require('../../../assets/image/a18.png')}
                                        style={{ resizeMode: 'stretch', height: 88, width: 88, alignSelf: 'center' }}
                                    />
                                    <Text style={[style.apptitle, { color: Colors.txt, textAlign: 'center', marginTop: 10 }]}>Congrats!</Text>
                                    <Text style={[style.r14, { color: Colors.dis, marginTop: 8, textAlign: 'center' }]}>You just Unlocked New Level </Text>
                                    <View style={{ paddingVertical: 25 }}>
                                        <TouchableOpacity
                                            onPress={() => {
                                                setVisible(false);
                                                // navigation.navigate('BottomNavigator');
                                            }}
                                            style={[style.btn]}>
                                            <Text style={[style.btntxt]}>Play now</Text>
                                        </TouchableOpacity>
                                    </View>

                                </View>

                            </View>
                        </View>
                    </Modal>
                </View>
            </KeyboardAvoidingView>
        </SafeAreaView>
    )
}