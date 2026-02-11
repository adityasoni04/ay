import { View, Dimensions, Text, SafeAreaView, TextInput, StatusBar, TouchableOpacity, Image, ScrollView, KeyboardAvoidingView, ImageBackground } from 'react-native'
import React, { useState, useContext } from 'react'
import style from '../../theme/style';
import { Colors } from '../../theme/color';
import { useNavigation } from '@react-navigation/native';
import { AppBar, HStack } from '@react-native-material/core';
import Icon from 'react-native-vector-icons/Ionicons';

const width = Dimensions.get('screen').width
const height = Dimensions.get('screen').height

export default function Overview() {
    const navigation = useNavigation();
    return (
        <SafeAreaView style={[style.area,]}>
            <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : null} >
                <View style={[style.main, { marginTop: 10, }]}>

                    <AppBar
                        elevation={0}
                        color={Colors.bg}
                        centerTitle={true}
                        title={<Text style={[style.r12, {}]}>Overview</Text>}
                        leading={<TouchableOpacity onPress={() => navigation.navigate('MyTabs')}>
                            <Icon name='chevron-back' size={24} color={Colors.txt} />
                        </TouchableOpacity>}
                        trailing={<HStack>
                            <Icon name='ellipsis-vertical' size={24} color={Colors.txt} />
                            <Icon name='heart-outline' size={24} color={Colors.txt} style={{ marginLeft: 15 }} />
                        </HStack>}
                    />

                    <ScrollView showsVerticalScrollIndicator={false} style={{ marginTop: 15 }}>

                        <Image source={require('../../../assets/image/s11.png')} resizeMode='stretch' style={{ height: height / 2.5, width: width - 40, }} />

                        <Text style={[style.r12, { fontSize: 30, textAlign: 'center', marginTop: 30 }]}>Bombardier</Text>

                        <Text style={[style.r14, { textAlign: 'center', marginTop: 15, color: Colors.dis }]}>Super smash bros ultimate villagers from the animal crossing series. This troops fight most effectively in large group.</Text>

                    </ScrollView>

                    <TouchableOpacity onPress={() => navigation.navigate('NDetail')}
                        style={[style.btn, { marginVertical: 20, flexDirection: 'row' }]}>
                        <Icon name='chevron-forward-circle-outline' size={24} color={Colors.secondary} />
                        <Text style={[style.btntxt, { marginLeft: 5 }]}>Get now</Text>
                    </TouchableOpacity>

                </View>
            </KeyboardAvoidingView>
        </SafeAreaView>
    )
}