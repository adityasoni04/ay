import { View, Dimensions, Text, SafeAreaView, TextInput, StatusBar, TouchableOpacity, Image, ScrollView, KeyboardAvoidingView, ImageBackground } from 'react-native'
import React, { useState, useContext } from 'react'
import style from '../../theme/style';
import { Colors } from '../../theme/color';
import { useNavigation } from '@react-navigation/native';
import { AppBar, HStack } from '@react-native-material/core';
import Icon from 'react-native-vector-icons/Ionicons';

const width = Dimensions.get('screen').width
const height = Dimensions.get('screen').height

export default function NDetail() {
    const navigation = useNavigation();
    return (
        <SafeAreaView style={[style.area,]}>
            <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : null} >
                <View style={[style.main, { marginTop: 10, }]}>

                    <AppBar
                        elevation={0}
                        color={Colors.bg}
                        centerTitle={true}
                        title={<Text style={[style.r12, {}]}>News</Text>}
                        leading={<TouchableOpacity onPress={() => navigation.navigate('Overview')}>
                            <Icon name='chevron-back' size={24} color={Colors.txt} />
                        </TouchableOpacity>}
                        trailing={<HStack>
                            <Image source={require('../../../assets/image/s6.png')} resizeMode='stretch' style={{ height: 24, width: 24, }} />
                            <Icon name='ellipsis-vertical' size={24} color={Colors.txt} style={{ marginLeft: 15 }} />
                        </HStack>}
                    />

                    <ScrollView showsVerticalScrollIndicator={false} style={{ marginTop: 15 }}>

                        <Text style={[style.apptitle, { color: Colors.txt }]}>Dialga & Palkia GX PIxcel Strategy </Text>

                        <View style={[style.list, { marginTop: 15 }]}>
                            <Icon name='calendar-number-outline' size={24} color={Colors.dis} />
                            <Text style={[style.r12, { color: Colors.dis, marginLeft: 12, flex: 1 }]}>Novembẻ 12, 2022</Text>
                        </View>

                        <Image source={require('../../../assets/image/s12.png')} resizeMode='stretch' style={{ height: height / 2.5, width: width - 40,marginTop:20 }} />

                        <Text style={[style.m14,{color:Colors.dis,marginTop:20}]}>The critically acclaimed Vermintide 2 is a visually stunning and groundbreaking melee action game pushing the boundaries of the first person co-op genre. Join the fight now!</Text>

                        <Text style={[style.m14,{color:Colors.dis,marginTop:10,marginBottom:20}]}>The critically acclaimed Vermintide 2 is a visually stunning and groundbreaking melee action game pushing the boundaries of the first person co-op genre. Join the fight now!</Text>

                    </ScrollView>
                </View>
            </KeyboardAvoidingView>
        </SafeAreaView>
    )
}