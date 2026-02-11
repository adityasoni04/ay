import { View, Text, ImageBackground, Modal, Dimensions, KeyboardAvoidingView, ScrollView, SafeAreaView, Image, TouchableOpacity, TextInput } from 'react-native'
import React, { useContext, useState } from 'react'
import { useNavigation } from '@react-navigation/native';
import style from '../../theme/style';
import { Colors } from '../../theme/color';
import { AppBar } from '@react-native-material/core';
import Icon from 'react-native-vector-icons/Ionicons';
import CheckBox from '@react-native-community/checkbox';

const height = Dimensions.get('screen').height
const width = Dimensions.get('screen').width

export default function Login() {
    const navigation = useNavigation();
    const [isSelected, setIsSelected] = useState(false)

    return (
        <SafeAreaView style={[style.area, { backgroundColor: Colors.bg }]}>
            <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : null}>
                <View style={[style.main, { backgroundColor: Colors.bg, marginTop: Platform.OS === 'ios' ? 10 : 0 }]}>

                    <AppBar
                        color={Colors.bg}
                        elevation={0}
                        centerTitle={true}
                        title='Sign in'
                        titleStyle={[style.b12, {}]}
                        leading={<TouchableOpacity>
                            <Icon name='chevron-back' size={22} color={Colors.txt} />
                        </TouchableOpacity>}
                        trailing={<TouchableOpacity >
                            <Icon name='ellipsis-vertical' size={20} color={Colors.txt} />
                        </TouchableOpacity>}
                    />

                    <ScrollView showsVerticalScrollIndicator={false} style={{ marginTop: 10, }}>

                        <Text style={[style.b14, { color: Colors.txt, textAlign: 'center' }]}>Welcome Back!</Text>

                        <Text style={[style.title, { color: Colors.red, textAlign: 'center', marginTop: 7, }]}>Game Lab</Text>

                        <Text style={[style.r14, { color: Colors.dis, textAlign: 'center', marginTop: 7, lineHeight: 20 }]}>It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. </Text>

                        <Text style={[style.b12, { marginTop: 40 }]}>PHONE NUMBER</Text>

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

                        <View style={[style.list, { marginVertical: 10, paddingLeft: 10, alignItems: 'flex-start' }]}>
                            <CheckBox
                                value={isSelected}
                                onValueChange={() => setIsSelected(!isSelected)}
                                tintColors={{ true: Colors.primary, false: '#8F92A140' }}
                                boxType={'square'}
                                onTintColor={Colors.primary}
                                onCheckColor={Colors.secondary}
                                onFillColor={Colors.primary}
                            />
                            <View>
                                <Text style={[style.m12, { marginLeft: 5, color: Colors.dis, lineHeight: 16 }]}>If you check this box, you indicate that you have read and agreed to the user agreement</Text>
                            </View>
                        </View>

                        <TouchableOpacity onPress={() => navigation.navigate('MyTabs')}
                            style={[style.btn, { marginTop: 30, flexDirection: 'row' }]}>
                            <Icon name='chevron-forward-circle-outline' size={16} color={Colors.bg}></Icon>
                            <Text style={[style.btntxt, { marginLeft: 10 }]}>Login</Text>
                        </TouchableOpacity>

                        <Text style={[style.r14, { color: Colors.dis, textAlign: 'center', marginTop: 20, lineHeight: 20 }]}>Unregistered users will automatically register and log in after authentication</Text>
                        
                        <TouchableOpacity onPress={() => navigation.navigate('Signup')}>
                            <Text style={[style.b14, { color: Colors.pur, textAlign: 'center', marginTop: 5 }]}>Login or register by email</Text>
                        </TouchableOpacity>
                        
                        <Text style={[style.r14, { color: Colors.dis, textAlign: 'center', marginTop: 30 }]}>Log in through third party </Text>

                        <View style={[style.list, { justifyContent: 'center', marginTop: 20, marginBottom: 20 }]}>
                            <Image source={require('../../../assets/image/a1.png')} resizeMode='stretch' style={{ height: 38, width: 38 }}></Image>
                            <Image source={require('../../../assets/image/a12.png')} resizeMode='stretch' style={{ height: 38, width: 38, marginHorizontal: 50 }}></Image>
                            <View style={[style.icon2, { borderRadius: 12, backgroundColor: Colors.primary, height: 38, width: 38 }]}>
                                <Icon name='logo-twitter' size={20} color={Colors.bg} />
                            </View>
                        </View>

                    </ScrollView>
                </View>
            </KeyboardAvoidingView>
        </SafeAreaView>
    )
}