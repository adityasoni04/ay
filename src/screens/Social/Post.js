import { View, Dimensions, Text, SafeAreaView, Modal, TextInput, StatusBar, TouchableOpacity, Image, ScrollView, KeyboardAvoidingView, ImageBackground } from 'react-native'
import React, { useState, useContext } from 'react'
import style from '../../theme/style';
import { Colors } from '../../theme/color';
import { useNavigation } from '@react-navigation/native';
import { AppBar, HStack } from '@react-native-material/core';
import Icon from 'react-native-vector-icons/Ionicons';

const width = Dimensions.get('screen').width
const height = Dimensions.get('screen').height

export default function Post() {
    const navigation = useNavigation();
    return (
        <SafeAreaView style={[style.area,]}>
            <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : null} >
                <View style={[style.main, { marginTop: 10, }]}>

                    <AppBar
                        elevation={0}
                        color={Colors.bg}
                        centerTitle={true}
                        title={<Text style={[style.r12, {}]}>Post</Text>}
                        leading={<TouchableOpacity onPress={() => navigation.navigate('MyTabs')}>
                            <Icon name='chevron-back' size={24} color={Colors.txt} />
                        </TouchableOpacity>}
                        trailing={<HStack>
                            <Icon name='ellipsis-vertical' size={24} color={Colors.txt} />
                        </HStack>}
                    />

                    <ScrollView showsVerticalScrollIndicator={false} style={{ marginTop: 15 }}>

                        <Text style={[style.r16]}>What do you want to post?</Text>
                        <Text style={[style.r14, { color: Colors.dis, marginTop: 3 }]}>Click in the button to select a file</Text>

                        <View style={[style.box2, style.shadow, style.list, { margin: 30, justifyContent: 'space-evenly' }]}>
                            <Icon name='mic-outline' size={24} color={Colors.dis} />
                            <Icon name='videocam-outline' size={24} color={Colors.dis} />
                            <Image source={require('../../../assets/image/s67.png')} resizeMode='stretch' style={{ height: 20, width: 20, }} />
                            <Image source={require('../../../assets/image/s68.png')} resizeMode='stretch' style={{ height: 20, width: 20, }} />
                            <Icon name='camera-outline' size={24} color={Colors.dis} />
                        </View>

                    </ScrollView>

                    <TouchableOpacity onPress={() => navigation.navigate('MyTabs')}
                        style={[style.btn, { marginVertical: 20, flexDirection: 'row' }]}>
                        <Icon name='pencil' size={20} color={Colors.secondary} />
                        <Text style={[style.btntxt, { marginLeft: 7 }]}>Upload Post</Text>
                    </TouchableOpacity>

                </View>
            </KeyboardAvoidingView>
        </SafeAreaView>
    )
}