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

export default function Event() {
    const navigation = useNavigation();
    const [s1, sets1] = useState(false);
    const [s2, sets2] = useState(false);
    const [s3, sets3] = useState(false);
    const [s4, sets4] = useState(true);
    const [s5, sets5] = useState(false);
    const [visible, setVisible] = useState(false);
    return (
        <SafeAreaView style={[style.area,]}>
            <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : null} >
                <View style={[style.main, { marginTop: 10, }]}>

                    <AppBar
                        elevation={0}
                        color={Colors.bg}
                        title={<Text style={[style.r22, { color: Colors.primary }]}>Game Lab</Text>}
                        leading={<Image source={require('../../../assets/image/s3.png')} resizeMode='stretch' style={{ height: 39, width: 39, }} />}
                        trailing={<HStack>
                            <Image source={require('../../../assets/image/s6.png')} resizeMode='stretch' style={{ height: 20, width: 20, }} />
                            <Icon name='notifications-outline' size={24} color={Colors.txt} style={{ marginLeft: 7 }} />
                        </HStack>}
                    />

                    <View style={{ marginTop: 10 }}>
                        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                            <TouchableOpacity onPress={() => setVisible(true)}>
                                <Image source={require('../../../assets/image/s49.png')} resizeMode='stretch' style={{ height: 48, width: 48, }} />
                            </TouchableOpacity>
                            <Image source={require('../../../assets/image/s50.png')} resizeMode='stretch' style={{ height: 48, width: 48, marginLeft: 12 }} />
                            <Image source={require('../../../assets/image/s51.png')} resizeMode='stretch' style={{ height: 48, width: 48, marginLeft: 12 }} />
                            <Image source={require('../../../assets/image/s52.png')} resizeMode='stretch' style={{ height: 48, width: 48, marginLeft: 12 }} />
                            <Image source={require('../../../assets/image/s53.png')} resizeMode='stretch' style={{ height: 48, width: 48, marginLeft: 12 }} />
                            <Image source={require('../../../assets/image/s54.png')} resizeMode='stretch' style={{ height: 48, width: 48, marginLeft: 12 }} />
                        </ScrollView>
                    </View>

                    <Modal transparent={true}
                        visible={visible}>
                        <View style={{
                            // width: width,
                            flex: 1,
                            backgroundColor: '#000000aa',
                            transparent: 'true',
                        }}>
                            <View style={[style.modalcontainer, { backgroundColor: Colors.bg, width: width - 40, marginVertical: 150 }]}>

                                <Image source={require('../../../assets/image/s69.png')} resizeMode='stretch' style={{ height: 80, width: 80, alignSelf: 'center' }} />

                                <Text style={[style.r16, { marginTop: 15, textAlign: 'center' }]}>Start a Live Video </Text>

                                <Text style={[style.r14, { marginTop: 5, textAlign: 'center', color: Colors.dis }]}>Setup a stream to start a new live video now </Text>

                                <Text style={[style.r22, { marginTop: 20, textAlign: 'center', color: Colors.red }]}>ID: 34355345</Text>

                                <TouchableOpacity onPress={() => setVisible(false)}
                                    style={[style.btn, { marginVertical: 20, }]}>
                                    <Text style={[style.btntxt, { marginLeft: 7 }]}>Go Live</Text>
                                </TouchableOpacity>

                                <Text style={[style.r14, { textAlign: 'center', color: Colors.pur }]}>Check Device</Text>

                            </View>
                        </View>
                    </Modal>
                    

                    <View style={[style.list1, { marginTop: 20 }]}>
                        <TouchableOpacity onPress={() => { sets1(true), sets2(false), sets3(false), sets4(false), sets5(false) }}>
                            <Text style={[style.r14, { color: s1 ? Colors.pur : Colors.dis }]}>Recomend</Text>
                        </TouchableOpacity>
                        <TouchableOpacity onPress={() => { sets1(false), sets2(true), sets3(false), sets4(false), sets5(false) }}>
                            <Text style={[style.r14, { color: s2 ? Colors.pur : Colors.dis }]}>Follow</Text>
                        </TouchableOpacity>
                        <TouchableOpacity onPress={() => { sets1(false), sets2(false), sets3(true), sets4(false), sets5(false) }}>
                            <Text style={[style.r14, { color: s3 ? Colors.pur : Colors.dis }]}>Review</Text>
                        </TouchableOpacity>
                        <TouchableOpacity onPress={() => { sets1(false), sets2(false), sets3(false), sets4(true), sets5(false) }}>
                            <Text style={[style.r14, { color: s4 ? Colors.pur : Colors.dis }]}>Events</Text>
                        </TouchableOpacity>
                        <TouchableOpacity onPress={() => { sets1(false), sets2(false), sets3(false), sets4(false), sets5(true) }}>
                            <Text style={[style.r14, { color: s5 ? Colors.pur : Colors.dis }]}>Video</Text>
                        </TouchableOpacity>
                    </View>

                    <ScrollView showsVerticalScrollIndicator={false} style={{ marginTop: 15 }}>

                        {
                            s4 ?
                                <View>
                                    <View style={[style.box2, style.shadow, { margin: 5, padding: 0, borderRadius: 35, marginTop: 15 }]}>
                                        <ImageBackground source={require('../../../assets/image/s55.png')} resizeMode='stretch' style={{ height: height / 4.5, width: width / 1.16, }} >
                                            <View style={[style.chip1, { height: 32, width: 87, backgroundColor: Colors.red, position: 'absolute', bottom: 12, right: 12 }]}>
                                                <Text style={[style.r12, { color: Colors.secondary }]}>04:36 : 23</Text>
                                            </View>
                                        </ImageBackground>
                                        <View style={{ padding: 15 }}>
                                            <Text style={[style.r12, { color: Colors.dis }]}>November 20, 2020</Text>
                                            <Text style={[style.r16]}>Regional Championship</Text>
                                            <View style={[style.list, { marginTop: 10 }]}>
                                                <View style={{ flex: 1 }}>
                                                    <Text style={[style.r12, { color: Colors.pur }]}>Constructed Deck - Swiss Round</Text>
                                                    <View style={[style.list, { marginTop: 5 }]}>
                                                        <Image source={require('../../../assets/image/s56.png')} resizeMode='stretch' style={{ height: 15, width: 15, }} />
                                                        <Text style={[style.r12, { color: Colors.dis, marginLeft: 5 }]}>Sheffield</Text>
                                                    </View>
                                                </View>
                                                <Image source={require('../../../assets/image/s57.png')} resizeMode='stretch' style={{ height: 24, width: 24, }} />
                                                <Image source={require('../../../assets/image/s58.png')} resizeMode='stretch' style={{ height: 24, width: 24, marginLeft: -5 }} />
                                                <Image source={require('../../../assets/image/s59.png')} resizeMode='stretch' style={{ height: 24, width: 24, marginLeft: -5 }} />
                                            </View>
                                        </View>
                                    </View>
                                    <View style={[style.list1, { marginTop: 20 }]}>
                                        <Text style={[style.r16]}>Event hot </Text>
                                        <Text style={[style.r12, { color: Colors.pur }]}>See all </Text>
                                    </View>
                                    <View style={{ marginTop: 15, marginBottom: 20 }}>
                                        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                                            <Image source={require('../../../assets/image/s60.png')} resizeMode='stretch' style={{ height: height / 5.8, width: width / 1.5, }} />
                                            <Image source={require('../../../assets/image/s61.png')} resizeMode='stretch' style={{ height: height / 5.8, width: width / 1.5, marginLeft: 12 }} />
                                        </ScrollView>
                                    </View>
                                </View>
                                : null
                        }

                        {
                            s1 ?
                                <View>
                                    <View style={[style.list, {}]}>
                                        <Image source={require('../../../assets/image/s38.png')} resizeMode='stretch' style={{ height: 15, width: 15, }} />
                                        <Text style={[style.r16, { marginLeft: 12, flex: 1 }]}>Recently Viewed </Text>
                                    </View>
                                    <View style={{ marginTop: 15, }}>
                                        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                                            <View>
                                                <Image source={require('../../../assets/image/s62.png')} resizeMode='stretch' style={{ height: 96, width: 68, }} />
                                                <Text style={[style.r12, { marginTop: 10 }]}>Sea of Thieves</Text>
                                            </View>
                                            <View style={{ marginLeft: 15 }}>
                                                <Image source={require('../../../assets/image/s63.png')} resizeMode='stretch' style={{ height: 96, width: 68, }} />
                                                <Text style={[style.r12, { marginTop: 10 }]}>Apollon 88</Text>
                                            </View>
                                            <View style={{ marginLeft: 15 }}>
                                                <Image source={require('../../../assets/image/s64.png')} resizeMode='stretch' style={{ height: 96, width: 68, }} />
                                                <Text style={[style.r12, { marginTop: 10 }]}>Noise Hunters</Text>
                                            </View>
                                            <View style={{ marginLeft: 15 }}>
                                                <Image source={require('../../../assets/image/s65.png')} resizeMode='stretch' style={{ height: 96, width: 68, }} />
                                                <Text style={[style.r12, { marginTop: 10 }]}>Alvo</Text>
                                            </View>
                                        </ScrollView>
                                    </View>
                                    <View style={[style.box2, style.shadow, { margin: 5, marginTop: 20, marginBottom: 20 }]}>
                                        <View style={[style.list]}>
                                            <Image source={require('../../../assets/image/s37.png')} resizeMode='stretch' style={{ height: 28, width: 28, }} />
                                            <Text style={[style.r14, { marginLeft: 10, color: Colors.dis, flex: 1 }]}>by KartRider Rush </Text>
                                            <TouchableOpacity
                                                style={[style.follow, { backgroundColor: '#0ABAC920' }]}>
                                                <Text style={[style.r12, { color: Colors.primary }]}>+Follow</Text>
                                            </TouchableOpacity>
                                        </View>
                                        <ImageBackground source={require('../../../assets/image/s66.png')} resizeMode='stretch' style={{ height: height / 3.5, width: width / 1.3, marginTop: 15 }} >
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
                                            <TouchableOpacity onPress={() => this.RBSheet.open()}>
                                                <RBSheet ref={ref => {
                                                    this.RBSheet = ref;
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
                                                        <TouchableOpacity onPress={() => { this.RBSheet.close(), navigation.navigate('Post') }}
                                                            style={[style.btn, { marginTop: 20, flexDirection: 'row' }]}>
                                                            <Icon name='pencil' size={20} color={Colors.secondary} />
                                                            <Text style={[style.btntxt, { marginLeft: 7 }]}>Posts</Text>
                                                        </TouchableOpacity>
                                                        <TouchableOpacity onPress={() => this.RBSheet.close()}
                                                            style={[style.btn, { marginTop: 20, flexDirection: 'row', backgroundColor: '#EDCE3B' }]}>
                                                            <Icon name='star-outline' size={20} color={Colors.secondary} />
                                                            <Text style={[style.btntxt, { marginLeft: 7 }]}>Review</Text>
                                                        </TouchableOpacity>
                                                        <TouchableOpacity onPress={() => this.RBSheet.close()}
                                                            style={[style.btn, { marginTop: 20, flexDirection: 'row', backgroundColor: Colors.red }]}>
                                                            <Icon name='play-circle-outline' size={20} color={Colors.secondary} />
                                                            <Text style={[style.btntxt, { marginLeft: 7 }]}>Lives</Text>
                                                        </TouchableOpacity>
                                                    </View>
                                                </RBSheet>
                                                <Icon name='ellipsis-horizontal' size={20} color={Colors.txt} />
                                            </TouchableOpacity>
                                        </View>
                                        <View style={[style.list, { marginTop: 7 }]}>
                                            <Text style={[style.r12, { color: Colors.dis }]}>#Magic</Text>
                                            <Text style={[style.r12, { color: Colors.dis, marginLeft: 7 }]}>#Animation</Text>
                                            <Text style={[style.r12, { color: Colors.dis, marginLeft: 7 }]}>#Detective </Text>
                                            <Text style={[style.r12, { color: Colors.dis, marginLeft: 7 }]}>#Crime</Text>
                                        </View>
                                    </View>
                                </View>
                                : null
                        }

                        {
                            s3 ?
                                <View>
                                    <View style={[style.box2, style.shadow, { margin: 5 }]}>
                                        <View style={[style.list]}>
                                            <Image source={require('../../../assets/image/s37.png')} resizeMode='stretch' style={{ height: 28, width: 28, }} />
                                            <View style={{ marginLeft: 10, flex: 1 }}>
                                                <Text style={[style.r14]}>KartRider Rush </Text>
                                                <Text style={[style.r12, { color: Colors.dis }]}>Edittor’s choise </Text>
                                            </View>
                                            <Icon name='star-outline' size={20} color={Colors.red} />
                                            <Text style={[style.r22, { color: Colors.red, marginLeft: 7 }]}>7.8</Text>
                                        </View>
                                        <Text style={[style.m12, { color: Colors.dis, marginTop: 15, lineHeight: 18 }]}>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into </Text>
                                        <View style={[style.list, { marginTop: 10 }]}>
                                            <Icon name='heart-outline' size={20} color={Colors.dis} />
                                            <Text style={[style.r12, { color: Colors.dis, marginLeft: 7, marginRight: 12 }]}>355 </Text>
                                            <Icon name='chatbubble-ellipses-outline' size={20} color={Colors.dis} />
                                            <Text style={[style.r12, { color: Colors.dis, marginLeft: 7, marginRight: 12 }]}>355 </Text>
                                            <Icon name='paper-plane-outline' size={20} color={Colors.dis} />
                                        </View>
                                    </View>

                                    <View style={[style.box2, style.shadow, { margin: 5, marginTop: 15, marginBottom: 20 }]}>
                                        <View style={[style.list]}>
                                            <Image source={require('../../../assets/image/s37.png')} resizeMode='stretch' style={{ height: 28, width: 28, }} />
                                            <View style={{ marginLeft: 10, flex: 1 }}>
                                                <Text style={[style.r14]}>KartRider Rush </Text>
                                                <Text style={[style.r12, { color: Colors.dis }]}>Edittor’s choise </Text>
                                            </View>
                                            <Icon name='star-outline' size={20} color={Colors.red} />
                                            <Text style={[style.r22, { color: Colors.red, marginLeft: 7 }]}>7.8</Text>
                                        </View>
                                        <Image source={require('../../../assets/image/s70.png')} resizeMode='stretch' style={{ height: height / 2.3, width: width / 1.3, marginTop: 15 }} />
                                    </View>
                                </View>
                                : null
                        }

                        {
                            s5 ?
                                <View>
                                    <View  style={[style.box2, style.shadow, { margin: 5, }]}>
                                        <View style={[style.list]}>
                                            <Image source={require('../../../assets/image/s37.png')} resizeMode='stretch' style={{ height: 28, width: 28, }} />
                                            <Text style={[style.r14, { marginLeft: 10, color: Colors.dis, flex: 1 }]}>by KartRider Rush </Text>
                                            <TouchableOpacity onPress={() => this.RBSheet1.open()}
                                                style={[style.follow, { backgroundColor: '#0ABAC920' }]}>

                                                <RBSheet ref={ref => {
                                                    this.RBSheet1 = ref;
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
                                                        <TouchableOpacity onPress={() => { this.RBSheet1.close() }}
                                                            style={[style.btn, { marginTop: 20, flexDirection: 'row' }]}>
                                                            <Image source={require('../../../assets/image/s72.png')} resizeMode='stretch' style={{ height: 18, width: 18 }} />
                                                            <Text style={[style.btntxt, { marginLeft: 7 }]}>Don't like this content </Text>
                                                        </TouchableOpacity>
                                                        <TouchableOpacity onPress={() => this.RBSheet1.close()}
                                                            style={[style.btn, { marginTop: 20, flexDirection: 'row', backgroundColor: Colors.pur }]}>
                                                            <Icon name='person-add-outline' size={20} color={Colors.secondary} />
                                                            <Text style={[style.btntxt, { marginLeft: 7 }]}>Unfollow this person </Text>
                                                        </TouchableOpacity>
                                                        <TouchableOpacity onPress={() => this.RBSheet1.close()}
                                                            style={[style.btn, { marginTop: 20, flexDirection: 'row', backgroundColor: Colors.red }]}>
                                                            <Image source={require('../../../assets/image/s73.png')} resizeMode='stretch' style={{ height: 17, width: 18 }} />
                                                            <Text style={[style.btntxt, { marginLeft: 7 }]}>Report </Text>
                                                        </TouchableOpacity>
                                                    </View>
                                                </RBSheet>

                                                <Text style={[style.r12, { color: Colors.primary }]}>+Follow</Text>
                                            </TouchableOpacity>
                                        </View>
                                        <TouchableOpacity onPress={()=>navigation.navigate('Media')}>
                                        <ImageBackground source={require('../../../assets/image/s66.png')} resizeMode='stretch' style={{ height: height / 3.5, width: width / 1.3, marginTop: 15 }} >
                                            <View style={{ flex: 1, justifyContent: 'flex-end' }}>
                                                <View style={[style.list, { margin: 12, justifyContent: 'space-between' }]}>
                                                    <View style={[style.icon1, { height: 24, width: 42, backgroundColor: '#1E1F2080' }]}>
                                                        <Text style={[style.r10, { color: Colors.secondary }]}>14:11</Text>
                                                    </View>
                                                    <Icon name='volume-high-outline' size={22} color={Colors.secondary} />
                                                </View>
                                            </View>
                                        </ImageBackground>
                                        </TouchableOpacity>
                                        
                                        <View style={[style.list, { marginTop: 15 }]}>
                                            <Text style={[style.r14, { flex: 1 }]}>Sow the opponent #1</Text>
                                            <Icon name='ellipsis-horizontal' size={20} color={Colors.txt} />
                                        </View>
                                        <View style={[style.list, { marginTop: 7 }]}>
                                            <Text style={[style.r12, { color: Colors.dis }]}>#Magic</Text>
                                            <Text style={[style.r12, { color: Colors.dis, marginLeft: 7 }]}>#Animation</Text>
                                            <Text style={[style.r12, { color: Colors.dis, marginLeft: 7 }]}>#Detective </Text>
                                            <Text style={[style.r12, { color: Colors.dis, marginLeft: 7 }]}>#Crime</Text>
                                        </View>
                                    </View>
                                    <TouchableOpacity onPress={()=>navigation.navigate('Media')} style={[style.box2, style.shadow, { margin: 5, marginTop: 15, marginBottom: 20 }]}>
                                        <View style={[style.list]}>
                                            <Image source={require('../../../assets/image/s37.png')} resizeMode='stretch' style={{ height: 28, width: 28, }} />
                                            <Text style={[style.r14, { marginLeft: 10, color: Colors.dis, flex: 1 }]}>by KartRider Rush </Text>
                                            <View style={[style.follow, { backgroundColor: '#0ABAC920' }]}>
                                                <Text style={[style.r12, { color: Colors.primary }]}>+Follow</Text>
                                            </View>
                                        </View>
                                        <ImageBackground source={require('../../../assets/image/s71.png')} resizeMode='stretch' style={{ height: height / 3.5, width: width / 1.3, marginTop: 15 }} >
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
                                        <View style={[style.list, { marginTop: 7 }]}>
                                            <Text style={[style.r12, { color: Colors.dis }]}>#Magic</Text>
                                            <Text style={[style.r12, { color: Colors.dis, marginLeft: 7 }]}>#Animation</Text>
                                            <Text style={[style.r12, { color: Colors.dis, marginLeft: 7 }]}>#Detective </Text>
                                            <Text style={[style.r12, { color: Colors.dis, marginLeft: 7 }]}>#Crime</Text>
                                        </View>
                                    </TouchableOpacity>
                                </View>
                                : null
                        }

                    </ScrollView>
                </View>
            </KeyboardAvoidingView>
        </SafeAreaView>
    )
}