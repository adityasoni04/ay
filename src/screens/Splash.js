import { View, Text, ImageBackground, Dimensions, SafeAreaView, Image } from 'react-native'
import React, { useContext } from 'react'
import { useNavigation } from '@react-navigation/native';
import { Colors } from '../theme/color';
import style from '../theme/style'

const height = Dimensions.get('screen').height
const width = Dimensions.get('screen').width

export default function Splash() {
  const navigation = useNavigation();
  return (
    <SafeAreaView style={[style.area, {}]}>
      <ImageBackground source={require('../../assets/image/s1.png')} resizeMode='stretch' style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
       
        <Text style={[style.apptitle, { color: Colors.secondary ,textAlign:'center'}]}>World{'\n'}
          <Text style={[style.title, { color: Colors.secondary }]}>Game Lab</Text></Text>
      </ImageBackground>
    </SafeAreaView>
  )
}