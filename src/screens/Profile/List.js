import { View, Text, ImageBackground, Modal, Dimensions, KeyboardAvoidingView, ScrollView, SafeAreaView, Image, TouchableOpacity, TextInput } from 'react-native'
import React, { useContext, useState } from 'react'
import { useNavigation } from '@react-navigation/native';
import style from '../../theme/style';
import { Colors } from '../../theme/color';
import { AppBar } from '@react-native-material/core';
import Icon from 'react-native-vector-icons/Ionicons';

const height = Dimensions.get('screen').height
const width = Dimensions.get('screen').width

export default function List() {
    const navigation = useNavigation();
    return (
        <SafeAreaView style={[style.area, { backgroundColor: Colors.bg }]}>
            <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : null}>
                <View style={[style.main, { backgroundColor: Colors.bg, marginTop: Platform.OS === 'ios' ? 10 : 0 }]}>

                    <AppBar
                        color={Colors.bg}
                        elevation={0}
                        centerTitle={true}
                        title='List team'
                        titleStyle={[style.b12, {}]}
                        leading={<TouchableOpacity onPress={() => navigation.navigate('Team')} >
                            <Icon name='chevron-back' size={22} color={Colors.txt} />
                        </TouchableOpacity>}
                        trailing={<View style={[style.list]}>
                            <Icon name='add' size={20} color={Colors.txt} style={{ marginRight: 10 }} />
                            <Icon name='ellipsis-vertical' size={20} color={Colors.txt} />
                        </View>}
                    />

                    <ScrollView showsVerticalScrollIndicator={false} style={{ marginTop: 10, }}>

                        <View style={[style.box1,style.shadow,style.list,{backgroundColor:Colors.bg,shadowColor:Colors.dis,margin:5,borderRadius:37}]}>
                            <Image source={require('../../../assets/image/a48.png')} style={{height:140,width:124,marginVertical:-15,marginLeft:-15}}></Image>
                            <View style={{flex:1,marginLeft:15}}>
                                <Text style={[style.apptitle,{}]}>Hafe life: Alyx</Text>
                                <Text style={[style.b14,{color:Colors.pur,marginTop:4}]}>Az team </Text>
                                <Text style={[style.m14,{color:Colors.dis,marginTop:6}]}>230 matchs  | win 88%</Text>
                            </View>
                        </View>

                        <View style={[style.box1,style.shadow,style.list,{backgroundColor:Colors.bg,shadowColor:Colors.dis,margin:5,borderRadius:37,marginTop:15}]}>
                            <Image source={require('../../../assets/image/a49.png')} style={{height:140,width:124,marginVertical:-15,marginLeft:-15}}></Image>
                            <View style={{flex:1,marginLeft:15}}>
                                <Text style={[style.apptitle,{}]}>Sea of Thieves</Text>
                                <Text style={[style.b14,{color:Colors.pur,marginTop:4}]}>Su team </Text>
                                <Text style={[style.m14,{color:Colors.dis,marginTop:6}]}>230 matchs  | win 88%</Text>
                            </View>
                        </View>

                        <View style={[style.box1,style.shadow,style.list,{backgroundColor:Colors.bg,shadowColor:Colors.dis,margin:5,borderRadius:37,marginTop:15}]}>
                            <Image source={require('../../../assets/image/a50.png')} style={{height:140,width:124,marginVertical:-15,marginLeft:-15}}></Image>
                            <View style={{flex:1,marginLeft:15}}>
                                <Text style={[style.apptitle,{}]}>3d Mark</Text>
                                <Text style={[style.b14,{color:Colors.pur,marginTop:4}]}>Apit team </Text>
                                <Text style={[style.m14,{color:Colors.dis,marginTop:6}]}>230 matchs  | win 88%</Text>
                            </View>
                        </View>

                        <View style={[style.box1,style.shadow,style.list,{backgroundColor:Colors.bg,shadowColor:Colors.dis,margin:5,borderRadius:37,marginTop:15,marginBottom:20}]}>
                            <Image source={require('../../../assets/image/a51.png')} style={{height:140,width:124,marginVertical:-15,marginLeft:-15}}></Image>
                            <View style={{flex:1,marginLeft:15}}>
                                <Text style={[style.apptitle,{}]}>On Ward </Text>
                                <Text style={[style.b14,{color:Colors.pur,marginTop:4}]}>SinDax team </Text>
                                <Text style={[style.m14,{color:Colors.dis,marginTop:6}]}>230 matchs  | win 88%</Text>
                            </View>
                        </View>

                    </ScrollView>
                </View>
            </KeyboardAvoidingView>
        </SafeAreaView>
    )
}