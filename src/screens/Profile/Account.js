import { View, Text, ImageBackground, Modal, Dimensions, KeyboardAvoidingView, ScrollView, SafeAreaView, Image, TouchableOpacity, TextInput } from 'react-native'
import React, { useContext, useState } from 'react'
import { useNavigation } from '@react-navigation/native';
import style from '../../theme/style';
import { Colors } from '../../theme/color';
import { AppBar } from '@react-native-material/core';
import Icon from 'react-native-vector-icons/Ionicons';
import RBSheet from 'react-native-raw-bottom-sheet';

const height = Dimensions.get('screen').height
const width = Dimensions.get('screen').width

export default function Account() {
    const navigation = useNavigation();
    return (
        <SafeAreaView style={[style.area, { backgroundColor: Colors.bg }]}>
            <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : null}>

                <ImageBackground source={require('../../../assets/image/a85.png')} resizeMode='stretch' style={{ height: 270, width: width, marginTop: -30 }}>

                    <AppBar
                        elevation={0}
                        centerTitle={true}
                        title='My Profile'
                        titleStyle={[style.b12, { color: Colors.bg }]}
                        style={{ backgroundColor: 'transparent', marginTop: 50, marginHorizontal: 15 }}
                        leading={<TouchableOpacity >
                            <Icon name='chevron-back' size={22} color={Colors.bg} />
                        </TouchableOpacity>}
                        trailing={<TouchableOpacity onPress={() => navigation.navigate('Setting')}>
                            <Icon name='settings-outline' size={20} color={Colors.bg} />
                        </TouchableOpacity>}
                    />
                </ImageBackground>

                <TouchableOpacity onPress={() => navigation.navigate('User')}>
                    <Image source={require('../../../assets/image/a86.png')} resizeMode='stretch' style={{ height: 120, width: 120, alignSelf: 'center', marginTop: -60 }}></Image>
                    <View style={{ position: 'absolute', alignSelf: 'center', bottom: 7, }}>
                        <TouchableOpacity onPress={() => navigation.navigate('Edit')} style={{ height: 32, width: 32, backgroundColor: Colors.primary, borderRadius: 16, alignItems: 'center', justifyContent: 'center', marginLeft: 72 }}>
                            <Image source={require('../../../assets/image/a94.png')} resizeMode='stretch' style={{ height: 24, width: 24 }}></Image>
                        </TouchableOpacity>
                    </View>
                </TouchableOpacity>

                <View style={[style.list1, { marginTop: -45, marginHorizontal: 20 }]}>
                    <Text style={[style.m14, { color: Colors.dis }]}>ID: 34355345</Text>
                    <View style={[style.list]}>
                        <View style={{ height: 8, width: 8, backgroundColor: Colors.primary, borderRadius: 8 }}></View>
                        <Text style={[style.m14, { color: Colors.dis, marginHorizontal: 10 }]}>Online</Text>
                        <Icon name='chevron-down' size={16} color={Colors.dis} />
                    </View>
                </View>
                <Text style={[style.apptitle, { marginLeft: 5, textAlign: 'center', marginTop: 30 }]}>Nembo Lukeni</Text>
                <Text style={[style.m14, { color: Colors.dis, textAlign: 'center', marginTop: 3 }]}>Frend come on, paly with me</Text>

                <View style={[style.main, { backgroundColor: Colors.bg, marginTop: Platform.OS === 'ios' ? 10 : 0 }]}>

                    <ScrollView showsVerticalScrollIndicator={false} style={{ marginTop: 20, }}>

                        <View style={[style.box, style.shadow, { backgroundColor: Colors.bg, shadowColor: Colors.dis, margin: 10, marginTop: 10, paddingHorizontal: 0, paddingVertical: 25 }]}>
                            <View style={[style.list, {}]}>
                                <TouchableOpacity onPress={() => this.RBSheet6.open()} style={{ flex: 1, alignItems: 'center' }}>
                                    <RBSheet ref={ref => {
                                        this.RBSheet6 = ref;
                                    }}
                                        height={200}
                                        openDuration={100}
                                        customStyles={{
                                            container: {
                                                borderTopRightRadius: 20,
                                                borderTopLeftRadius: 20,
                                                backgroundColor: Colors.bg
                                            }
                                        }}>
                                        <View style={{ marginHorizontal: 20, marginTop: 20 }}>
                                            <View style={[style.list, { marginTop: 10 }]}>
                                                <View style={[style.chip, { backgroundColor: Colors.dis }]}>
                                                    <Text style={[style.b12, { color: Colors.bg }]}>Posts</Text>
                                                </View>
                                                <View style={[style.chip, { backgroundColor: Colors.dis, marginLeft: 15 }]}>
                                                    <Text style={[style.b12, { color: Colors.bg }]}>Photos</Text>
                                                </View>
                                                <View style={[style.chip, { backgroundColor: Colors.dis, marginLeft: 15 }]}>
                                                    <Text style={[style.b12, { color: Colors.bg }]}>Challenge</Text>
                                                </View>
                                            </View>
                                            <View style={[style.list, { marginTop: 20 }]}>
                                                <View style={[style.chip, { backgroundColor: Colors.dis ,height:32}]}>
                                                    <Text style={[style.b12, { color: Colors.bg }]}>Hight light </Text>
                                                </View>
                                                <View style={[style.chip, { backgroundColor: Colors.dis, marginLeft: 15 }]}>
                                                    <Text style={[style.b12, { color: Colors.bg }]}>Video</Text>
                                                </View>
                                                <View style={[style.chip, { backgroundColor: Colors.dis, marginLeft: 15 }]}>
                                                    <Text style={[style.b12, { color: Colors.bg }]}>Information</Text>
                                                </View>
                                            </View>
                                            <View style={[style.list, { marginTop: 20 }]}>
                                                <View style={[style.chip, { backgroundColor: Colors.dis }]}>
                                                    <Text style={[style.b12, { color: Colors.bg }]}>Patch Notes</Text>
                                                </View>
                                                <View style={[style.chip, { backgroundColor: Colors.dis, marginLeft: 15 }]}>
                                                    <Text style={[style.b12, { color: Colors.bg }]}>Favorites</Text>
                                                </View>
                                                <View style={[style.chip, { backgroundColor: Colors.dis, marginLeft: 15 }]}>
                                                    <Text style={[style.b12, { color: Colors.bg }]}>Team</Text>
                                                </View>
                                            </View>
                                        </View>
                                    </RBSheet>
                                    <Image source={require('../../../assets/image/a95.png')} resizeMode='stretch' style={{ height: 48, width: 48 }}></Image>
                                    <Text style={[style.b12, { color: Colors.dis, marginTop: 10 }]}>Post</Text>
                                </TouchableOpacity>
                                <View style={{ flex: 1, alignItems: 'center' }}>
                                    <View style={[style.icon1, {}]}>
                                        <Image source={require('../../../assets/image/a99.png')} resizeMode='stretch' style={{ height: 40, width: 40 }}></Image>
                                    </View>
                                    <Text style={[style.b12, { color: Colors.dis, marginTop: 10 }]}>Photos</Text>
                                </View>
                                <TouchableOpacity onPress={() => navigation.navigate('Schedule')} style={{ flex: 1, alignItems: 'center' }}>
                                    <Image source={require('../../../assets/image/a101.png')} resizeMode='stretch' style={{ height: 48, width: 48 }}></Image>
                                    <Text style={[style.b12, { color: Colors.dis, marginTop: 10 }]}>Schedule</Text>
                                </TouchableOpacity>
                            </View>
                            <View style={[style.list, { marginTop: 20 }]}>
                                <TouchableOpacity onPress={() => navigation.navigate('Info')} style={{ flex: 1, alignItems: 'center' }}>
                                    <Image source={require('../../../assets/image/a97.png')} resizeMode='stretch' style={{ height: 48, width: 48 }}></Image>
                                    <Text style={[style.b12, { color: Colors.dis, marginTop: 10 }]}>Info</Text>
                                </TouchableOpacity>
                                <TouchableOpacity onPress={() => navigation.navigate('Team')} style={{ flex: 1, alignItems: 'center' }}>
                                    <View style={[style.icon1, {}]}>
                                        <Image source={require('../../../assets/image/a98.png')} resizeMode='stretch' style={{ height: 40, width: 40 }}></Image>
                                    </View>
                                    <Text style={[style.b12, { color: Colors.dis, marginTop: 10 }]}>Team</Text>
                                </TouchableOpacity>
                                <TouchableOpacity onPress={() => navigation.navigate('Favourite')} style={{ flex: 1, alignItems: 'center' }}>
                                    <View style={[style.icon1, {}]}>
                                        <Image source={require('../../../assets/image/a100.png')} resizeMode='stretch' style={{ height: 40, width: 40 }}></Image>
                                    </View>
                                    <Text style={[style.b12, { color: Colors.dis, marginTop: 10 }]}>Favorites</Text>
                                </TouchableOpacity>
                            </View>
                            <View style={[style.list, { marginTop: 20 }]}>
                                <TouchableOpacity onPress={() => this.RBSheet5.open()} style={{ flex: 1, alignItems: 'center' }}>
                                    <RBSheet ref={ref => {
                                        this.RBSheet5 = ref;
                                    }}
                                        height={300}
                                        openDuration={100}
                                        customStyles={{
                                            container: {
                                                borderTopRightRadius: 20,
                                                borderTopLeftRadius: 20,
                                                backgroundColor: Colors.bg
                                            }
                                        }}>
                                        <View style={{ marginHorizontal: 20, marginTop: 20 }}>
                                            <TouchableOpacity onPress={() => { this.RBSheet5.close() }}
                                                style={[style.btn, { marginTop: 20, flexDirection: 'row' }]}>
                                                <Icon name='refresh' size={20} color={Colors.secondary} />
                                                <Text style={[style.btntxt, { marginLeft: 7 }]}>History </Text>
                                            </TouchableOpacity>
                                            <TouchableOpacity onPress={() => this.RBSheet5.close()}
                                                style={[style.btn, { marginTop: 20, flexDirection: 'row', backgroundColor: '#EDCE3B' }]}>
                                                <Icon name='share-social-outline' size={20} color={Colors.secondary} />
                                                <Text style={[style.btntxt, { marginLeft: 7 }]}>Connect</Text>
                                            </TouchableOpacity>
                                            <TouchableOpacity onPress={() => this.RBSheet5.close()}
                                                style={[style.btn, { marginTop: 20, flexDirection: 'row', backgroundColor: Colors.red }]}>
                                                <Icon name='log-in-outline' size={20} color={Colors.secondary} />
                                                <Text style={[style.btntxt, { marginLeft: 7 }]}>Report </Text>
                                            </TouchableOpacity>
                                        </View>
                                    </RBSheet>
                                    <Image source={require('../../../assets/image/a96.png')} resizeMode='stretch' style={{ height: 48, width: 48 }}></Image>
                                    <Text style={[style.b12, { color: Colors.dis, marginTop: 10 }]}>Analyst</Text>
                                </TouchableOpacity>
                                <View style={{ flex: 1, alignItems: 'center' }}>
                                    <TouchableOpacity onPress={() => navigation.navigate('Message')} style={[style.icon1, { backgroundColor: Colors.primary }]}>
                                        <Image source={require('../../../assets/image/a70.png')} resizeMode='stretch' style={{ height: 40, width: 40 }}></Image>
                                    </TouchableOpacity>
                                    <Text style={[style.b12, { color: Colors.dis, marginTop: 10 }]}>Chat</Text>
                                </View>
                                <View style={{ flex: 1, alignItems: 'center' }}>

                                </View>
                            </View>
                        </View>

                    </ScrollView>
                </View>
            </KeyboardAvoidingView>
        </SafeAreaView>
    )
}