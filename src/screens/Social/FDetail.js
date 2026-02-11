import { View, Dimensions, Text, SafeAreaView, Modal, TextInput, StatusBar, TouchableOpacity, Image, ScrollView, KeyboardAvoidingView, ImageBackground } from 'react-native'
import React, { useState, useContext } from 'react'
import style from '../../theme/style';
import { Colors } from '../../theme/color';
import { useNavigation } from '@react-navigation/native';
import { AppBar, HStack } from '@react-native-material/core';
import Icon from 'react-native-vector-icons/Ionicons';
import RBSheet from 'react-native-raw-bottom-sheet';

const width = Dimensions.get('screen').width
const height = Dimensions.get('screen').height

export default function FDetail() {
    const navigation = useNavigation();
    return (
        <SafeAreaView style={[style.area, {}]}>
            <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : null} >
                <ImageBackground source={require('../../../assets/image/s74.png')} resizeMode='stretch' style={{ height: height / 2, marginTop: -20 }} >
                    <AppBar
                        elevation={0}
                        style={{ backgroundColor: 'transparent', marginHorizontal: 18, marginTop: 20 }}
                        leading={<TouchableOpacity onPress={() => navigation.navigate('Media')}>
                            <Icon name='chevron-back' size={22} color={Colors.secondary} />
                        </TouchableOpacity>}
                        trailing={<HStack>
                            <Icon name='bookmark-outline' size={20} color={Colors.secondary} />
                            <Icon name='ellipsis-vertical' size={20} color={Colors.secondary} style={{ marginLeft: 15 }} />
                        </HStack>}
                    />
                </ImageBackground>

                <View style={[style.area, { backgroundColor: Colors.txt, marginTop: -130 }]}>
                    <View style={[style.list, { padding: 20 }]}>
                        <View style={{ flex: 1 }}>
                            <Text style={[style.r22, { color: Colors.secondary }]}>Overwatch</Text>
                            <View style={[style.list, { marginTop: 5 }]}>
                                <Text style={[style.r12, { color: Colors.secondary }]}>Develop</Text>
                                <Image source={require('../../../assets/image/s57.png')} resizeMode='stretch' style={{ height: 24, width: 24, marginLeft: 12 }} />
                                <Image source={require('../../../assets/image/s58.png')} resizeMode='stretch' style={{ height: 24, width: 24, marginLeft: -5 }} />
                                <Image source={require('../../../assets/image/s59.png')} resizeMode='stretch' style={{ height: 24, width: 24, marginLeft: -5 }} />
                            </View>
                        </View>
                        <View style={{ alignItems: 'flex-end' }}>
                            <View style={[style.list]}>
                                <Image source={require('../../../assets/image/s75.png')} resizeMode='stretch' style={{ height: 12, width: 14, }} />
                                <Text style={[style.r12, { color: Colors.secondary, marginLeft: 7 }]}>700.00k player </Text>
                            </View>
                            <TouchableOpacity style={[style.btn, { height: 32, width: width / 3, borderRadius: 8, marginTop: 5 }]}>
                                <Text style={[style.r12, { color: Colors.secondary }]}>Join forum</Text>
                            </TouchableOpacity>
                        </View>
                    </View>

                    <View style={[style.main, { borderTopLeftRadius: 20, borderTopRightRadius: 20 }]}>
                        <ScrollView showsVerticalScrollIndicator={false} style={{ marginTop: 15 }}>

                            <View style={[style.list1, { marginTop: 10 }]}>
                                <Text style={[style.r14, { color: Colors.pur }]}>Feed</Text>
                                <Text style={[style.r14, { color: Colors.dis }]}>Review</Text>
                                <Text style={[style.r14, { color: Colors.dis }]}>Tag</Text>
                                <Text style={[style.r14, { color: Colors.dis }]}>Choice</Text>
                                <Text style={[style.r14, { color: Colors.dis }]}>Official</Text>
                                <View style={[style.icon1, { height: 32, width: 32, backgroundColor: Colors.red }]}>
                                    <Icon name='grid-outline' size={15} color={Colors.secondary} />
                                </View>
                            </View>

                            <TouchableOpacity onPress={() => this.RBSheet2.open()}
                                style={[style.list, { justifyContent: 'center', marginTop: 15 }]}>

                                <RBSheet ref={ref => {
                                    this.RBSheet2 = ref;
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
                                        <TouchableOpacity onPress={() => { this.RBSheet2.close() }}
                                            style={[style.btn, { marginTop: 20, flexDirection: 'row' }]}>
                                            <Image source={require('../../../assets/image/s77.png')} resizeMode='stretch' style={{ height: 18, width: 18 }} />
                                            <Text style={[style.btntxt, { marginLeft: 7 }]}>Default</Text>
                                        </TouchableOpacity>
                                        <TouchableOpacity onPress={() => this.RBSheet2.close()}
                                            style={[style.btn, { marginTop: 20, flexDirection: 'row', backgroundColor:'#EDCE3B' }]}>
                                            <Icon name='share-social-outline' size={20} color={Colors.secondary} />
                                            <Text style={[style.btntxt, { marginLeft: 7 }]}>Hot </Text>
                                        </TouchableOpacity>
                                        <TouchableOpacity onPress={() => this.RBSheet2.close()}
                                            style={[style.btn, { marginTop: 20, flexDirection: 'row', backgroundColor: Colors.red }]}>
                                            <Icon name='log-out-outline' size={20} color={Colors.secondary}/>
                                            <Text style={[style.btntxt, { marginLeft: 7 }]}>Latest </Text>
                                        </TouchableOpacity>
                                    </View>
                                </RBSheet>

                                <Icon name='chevron-down-circle-outline' size={20} color={Colors.pur} />
                                <Text style={[style.r12, { color: Colors.pur, marginLeft: 7 }]}>Default</Text>
                            </TouchableOpacity>

                            <View style={[style.box2, style.shadow, { margin: 5, marginTop: 15, marginBottom: 20 }]}>
                                <View style={[style.list]}>
                                    <Image source={require('../../../assets/image/s37.png')} resizeMode='stretch' style={{ height: 28, width: 28, }} />
                                    <Text style={[style.r14, { marginLeft: 10, flex: 1 }]}>by KartRider Rush </Text>
                                    <Text style={[style.r12, { color: Colors.dis }]}>21h ago</Text>
                                </View>
                                <ImageBackground source={require('../../../assets/image/s76.png')} resizeMode='stretch' style={{ height: height / 3.5, width: width / 1.3, marginTop: 15 }} >
                                    <View style={{ flex: 1, justifyContent: 'flex-end' }}>
                                        <View style={[style.list, { margin: 12, justifyContent: 'space-between' }]}>
                                            <View style={[style.icon1, { height: 24, width: 42, backgroundColor: '#1E1F2080' }]}>
                                                <Text style={[style.r10, { color: Colors.secondary }]}>14:11</Text>
                                            </View>
                                            <Icon name='volume-high-outline' size={22} color={Colors.secondary} />
                                        </View>
                                    </View>
                                </ImageBackground>
                                <View style={[style.list, { marginTop: 15 }]}>
                                    <Text style={[style.r14, { flex: 1 }]}>Sow the opponent #1</Text>
                                    <Icon name='ellipsis-horizontal' size={20} color={Colors.txt} />
                                </View>
                                <View style={[style.list, { marginTop: 10 }]}>
                                    <Icon name='heart-outline' size={20} color={Colors.dis} />
                                    <Text style={[style.r12, { color: Colors.dis, marginLeft: 7, marginRight: 12 }]}>355 </Text>
                                    <Icon name='chatbubble-ellipses-outline' size={20} color={Colors.dis} />
                                    <Text style={[style.r12, { color: Colors.dis, marginLeft: 7, marginRight: 12 }]}>355 </Text>
                                </View>
                            </View>

                        </ScrollView>
                    </View>


                </View>
            </KeyboardAvoidingView>
        </SafeAreaView>
    )
}