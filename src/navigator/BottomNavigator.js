import React, { useContext, useState, useRef } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Image } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
// import Home from '../screens/Home';
import Ionicons from "react-native-vector-icons/Ionicons"
import Icons from 'react-native-vector-icons/MaterialCommunityIcons'
import { Colors } from '../theme/color';
import Icon from 'react-native-vector-icons/Ionicons'
import style from '../theme/style';
import Home from '../screens/Home/Home';
import Event from '../screens/Social/Event';
import Store from '../screens/Store/Store';
import Account from '../screens/Profile/Account';

const Tab = createBottomTabNavigator();

export default function MyTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarButton: (props) => <TouchableOpacity {...props} activeOpacity={0.2}/>,
        tabBarStyle: { height: 80, backgroundColor: Colors.bg, paddingBottom: 8, borderTopColor: Colors.bg, },
        // tabBarShowLabel: false,
        tabBarLabelStyle: {
          fontSize: 14,
          color: Colors.dis,
          fontWeight: 'bold',
        },
        headerShown: false,
        tabBarLabelPosition: 'beside-icon',
      }}
    >

      <Tab.Screen
        name="Home"
        component={Home}
        options={{
          tabBarLabel: ({ focused, color }) => <Text style={[style.b14, { color: focused ? Colors.pur : Colors.dis }]}>Home</Text>,
          tabBarActiveTintColor: Colors.primary,
          tabBarIcon: () => false,
        }}
      />

      <Tab.Screen
        name="Event"
        component={Event}
        options={{
          tabBarLabel: ({ focused, color }) => <Text style={[style.b14, { color: focused ? Colors.pur : Colors.dis }]}>Meal Plans</Text>,
          tabBarIcon: () => null,
        }}
      />

      <Tab.Screen
        name="Store"
        component={Store}
        options={{
          tabBarLabel: ({ focused, color }) => <Text style={[style.b14, { color: focused ? Colors.pur : Colors.dis }]}>Store</Text>,
          tabBarIcon: () => null,
        }}
      />

      {/* <Tab.Screen name="Home" component={Home}
        options={{
          tabBarShowLabel: false,
          tabBarIcon: ({ focused, color }) => {
            return <Text style={[style.b14, { color: focused ? Colors.pur : Colors.dis}]}>Home</Text>
          },
          headerShown: false,
        }}
      /> 
      <Tab.Screen name="Event" component={Event}
        options={{
          tabBarShowLabel: false,
          tabBarIcon: ({ focused, color }) => {
            return <Text style={[style.b14, { color: focused ? Colors.pur : Colors.dis}]}>Meal Plans</Text>
          },
          headerShown: false,
        }} />

      <Tab.Screen name="Store" component={Store}
        options={{
          tabBarShowLabel: false,
          tabBarLabel: ({ focused, color }) => {
            return <Text style={[style.b14, { color: focused ? Colors.pur : Colors.dis}]}>Store</Text>
          },
          tabBarIcon: () => null,
          headerShown: false,
        }} />    */}

      <Tab.Screen name="Account" component={Account}
        options={{
          tabBarShowLabel: true,
          tabBarIcon: ({ focused, color }) => {
            return <Icon name='person-circle-outline' size={30} color={focused ? Colors.pur : Colors.dis} />
          },
          tabBarLabel: () => null,
          headerShown: false,
        }} />

    </Tab.Navigator>
  );
}


