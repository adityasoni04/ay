import { View, Text, ImageBackground, Modal, Dimensions, KeyboardAvoidingView, ScrollView, SafeAreaView, Image, TouchableOpacity, TextInput } from 'react-native'
import React, { useContext, useState } from 'react'
import { useNavigation } from '@react-navigation/native';
import style from '../../theme/style';
import { Colors } from '../../theme/color';
import { AppBar } from '@react-native-material/core';
import Icon from 'react-native-vector-icons/Ionicons';

const height = Dimensions.get('screen').height
const width = Dimensions.get('screen').width

export default function Signup() {
    const navigation = useNavigation();
    const [isPasswordVisible, setIsPasswordVisible] = useState(false)

    return (
        <SafeAreaView style={[style.area, { backgroundColor: Colors.bg }]}>
            <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : null}>
                <View style={[style.main, { backgroundColor: Colors.bg, marginTop: Platform.OS === 'ios' ? 10 : 0 }]}>

                    <AppBar
                        color={Colors.bg}
                        elevation={0}
                        centerTitle={true}
                        title='Register'
                        titleStyle={[style.b12, {}]}
                        leading={<TouchableOpacity onPress={() => navigation.navigate('Login')} >
                            <Icon name='chevron-back' size={22} color={Colors.txt} />
                        </TouchableOpacity>}
                        trailing={<TouchableOpacity >
                            <Icon name='ellipsis-vertical' size={20} color={Colors.txt} />
                        </TouchableOpacity>}
                    />

                    <ScrollView showsVerticalScrollIndicator={false} style={{ marginTop: 10, }}>

                        <Text style={[style.apptitle, { color: Colors.txt, textAlign: 'center' }]}>Create an account</Text>

                        <Text style={[style.r14, { color: Colors.dis, textAlign: 'center', marginTop: 10, lineHeight: 20 }]}>It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. </Text>

                        <Text style={[style.b12, { marginTop: 40 }]}>NAME</Text>

                        <View style={[style.txtinput, { marginTop: 8, }]}>
                            <TextInput placeholder='Harry Marsh'
                                selectionColor={Colors.primary}
                                placeholderTextColor={Colors.dis}
                                style={[style.r14, { flex: 1, }]}
                            />
                            <Icon name='eye-outline' size={16} color={Colors.dis}></Icon>
                        </View>

                        <Text style={[style.b12, { marginTop: 25 }]}>PHONE NUMBER</Text>

                        <View style={[style.txtinput, { marginTop: 8, }]}>
                        <Text style={[style.r14,{marginRight:5}]}>+56</Text>
                            <Icon name='caret-down' size={14} color={Colors.txt} />
                            <TextInput placeholder='+932889274'
                                selectionColor={Colors.primary}
                                placeholderTextColor={Colors.dis}
                                style={[style.r14, { flex: 1, marginLeft: 20 }]}
                            />
                            <Icon name='eye-outline' size={16} color={Colors.dis}></Icon>
                        </View>

                        <Text style={[style.b12, { marginTop: 25 }]}>PASSWORD</Text>

                        <View style={[style.txtinput, { marginTop: 8, }]}>
                            <TextInput placeholder='Enter pass'
                                secureTextEntry={!isPasswordVisible}
                                selectionColor={Colors.primary}
                                placeholderTextColor={Colors.dis}
                                style={[style.r14, { flex: 1, }]}
                            />
                            <TouchableOpacity onPress={() => setIsPasswordVisible(!isPasswordVisible)} >
                                <Icon name={isPasswordVisible ? 'eye-off-outline' : 'eye-outline'} color={Colors.dis} size={16} />
                            </TouchableOpacity>
                        </View>

                        <Text style={[style.m14, { color: Colors.dis, marginTop: 30, lineHeight: 20 }]}>I want to receive notification emails. Subscribe to newsletter. If you register, you will agree</Text>

                        <TouchableOpacity >
                            <Text style={[style.b14, { color: Colors.pur, marginTop: 5 }]}>User Agreement</Text>
                        </TouchableOpacity>

                        <TouchableOpacity onPress={() => navigation.navigate('Otp')}
                            style={[style.btn, { marginTop: 40, flexDirection: 'row',marginBottom:20 }]}>
                            <Icon name='chevron-forward-circle-outline' size={16} color={Colors.bg}></Icon>
                            <Text style={[style.btntxt, { marginLeft: 10 }]}>Register</Text>
                        </TouchableOpacity>

                    </ScrollView>
                </View>
            </KeyboardAvoidingView>
        </SafeAreaView>
    )
}