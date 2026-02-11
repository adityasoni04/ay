import { View, Text, ImageBackground, Modal, Dimensions, KeyboardAvoidingView, ScrollView, SafeAreaView, Image, TouchableOpacity, TextInput } from 'react-native'
import React, { useContext, useState } from 'react'
import { useNavigation } from '@react-navigation/native';
import style from '../../theme/style';
import { Colors } from '../../theme/color';
import { AppBar } from '@react-native-material/core';
import Icon from 'react-native-vector-icons/Ionicons';

const height = Dimensions.get('screen').height
const width = Dimensions.get('screen').width

export default function Edit() {
    const navigation = useNavigation();
    return (
        <SafeAreaView style={[style.area, { backgroundColor: Colors.bg }]}>
            <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : null}>
                <View style={[style.main, { backgroundColor: Colors.bg, marginTop: Platform.OS === 'ios' ? 10 : 0 }]}>

                    <AppBar
                        color={Colors.bg}
                        elevation={0}
                        centerTitle={true}
                        title='Edit Account '
                        titleStyle={[style.b12, {}]}
                        leading={<TouchableOpacity onPress={() => navigation.navigate('MyTabs')} >
                            <Icon name='chevron-back' size={22} color={Colors.txt} />
                        </TouchableOpacity>}
                        trailing={<TouchableOpacity >
                            <Icon name='ellipsis-vertical' size={20} color={Colors.txt} />
                        </TouchableOpacity>}
                    />

                    <ScrollView showsVerticalScrollIndicator={false} style={{ marginTop: 10, }}>

                        <View style={[style.list1, {}]}>
                            <Text style={[style.m14, { color: Colors.dis }]}>ID: 34355345</Text>
                            <Image source={require('../../../assets/image/a52.png')} resizeMode='stretch' style={{ height: 60, width: 60 }}></Image>
                            <View style={[style.list]}>
                                <View style={{ height: 8, width: 8, backgroundColor: Colors.primary, borderRadius: 8 }}></View>
                                <Text style={[style.m14, { color: Colors.dis, marginHorizontal: 10 }]}>Online</Text>
                                <Icon name='chevron-down' size={16} color={Colors.dis} />
                            </View>
                        </View>

                        <View style={[style.list, { marginTop: 30 }]}>
                            <Text style={[style.b14, { color: Colors.pur }]}>Informations</Text>
                            <Text style={[style.b14, { color: Colors.dis, marginLeft: 20 }]}>Contact</Text>
                        </View>

                        <View style={{ width: 20, height: 3, backgroundColor: Colors.pur, borderRadius: 4, marginTop: 4, marginLeft: 30 }}></View>

                        <Text style={[style.b12, { marginTop: 30 }]}>NAME</Text>
                        <View style={[style.txtinput, { marginTop: 8, }]}>
                            <TextInput placeholder='Dina Glenn'
                                selectionColor={Colors.primary}
                                placeholderTextColor={Colors.dis}
                                style={[style.r14, { flex: 1, }]}
                            />
                        </View>

                        <Text style={[style.b12, { marginTop: 20 }]}>BIRTHDAY</Text>
                        <View style={[style.txtinput, { marginTop: 8, }]}>
                            <TextInput placeholder='26/10/1991'
                                selectionColor={Colors.primary}
                                placeholderTextColor={Colors.dis}
                                style={[style.r14, { flex: 1, }]}
                            />
                        </View>

                        <Text style={[style.b12, { marginTop: 20 }]}>LOCATION</Text>
                        <View style={[style.txtinput, { marginTop: 8, }]}>
                            <TextInput placeholder='San Francisco, CA'
                                selectionColor={Colors.primary}
                                placeholderTextColor={Colors.dis}
                                style={[style.r14, { flex: 1, }]}
                            />
                        </View>

                        <Text style={[style.b12, { marginTop: 20 }]}>BIO</Text>
                        <View style={[style.txtinput, { marginTop: 8, height: 90, alignItems: 'flex-start' }]}>
                            <TextInput placeholder='Faker streams live on Twitch! Check out their videos, sign up ... T1 Faker.'
                                multiline={true}
                                selectionColor={Colors.primary}
                                placeholderTextColor={Colors.dis}
                                style={[style.r14, { flex: 1, textAlignVertical: 'top' }]}
                            />
                        </View>

                    </ScrollView>
                    <TouchableOpacity onPress={() => navigation.navigate('MyTabs')}
                        style={[style.btn, { marginTop: 20, marginBottom: 20 }]}>
                        <Text style={[style.btntxt, { }]}>Save Changes</Text>
                    </TouchableOpacity>
                </View>
            </KeyboardAvoidingView>
        </SafeAreaView>
    )
}