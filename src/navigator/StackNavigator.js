import { View, Text, StatusBar } from 'react-native'
import React, { useState, useContext, useEffect } from 'react'
import { NavigationContainer, DarkTheme, DefaultTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { EventRegister } from 'react-native-event-listeners';
import { Colors } from '../theme/color';

import Setting from '../screens/Profile/Setting';
import Login from '../screens/Login/Login';
import Signup from '../screens/Login/Signup';
import TruecallerLogin from '../screens/Login/TruecallerLogin';
import Tag from '../screens/Profile/Tag';
import Reward from '../screens/Profile/Reward';
import Info from '../screens/Profile/Info';
import Gift from '../screens/Profile/Gift';
import Sugest from '../screens/Profile/Sugest';
import Search from '../screens/Profile/Search';
import SResult from '../screens/Profile/SResult';
import Desc from '../screens/Profile/Desc';
import Message from '../screens/Profile/Message';
import List from '../screens/Profile/List';
import Edit from '../screens/Profile/Edit';
import Team from '../screens/Profile/Team';
import Favourite from '../screens/Profile/Favourite';
import User from '../screens/Profile/User';
import LeaderB from '../screens/Profile/LeaderB';
import Account from '../screens/Profile/Account';

import Splash from '../screens/Splash';
import Otp from '../screens/Login/Otp';
import Start from '../screens/Login/Start';
import Home from '../screens/Home/Home';
import Overview from '../screens/Home/Overview';
import NDetail from '../screens/Home/NDetail';
import Notify from '../screens/Home/Notify';
import Detail from '../screens/Home/Detail';
import Review from '../screens/Home/Review';
import Following from '../screens/Home/Following';
import Event from '../screens/Social/Event';
import Post from '../screens/Social/Post';
import Media from '../screens/Social/Media';
import FDetail from '../screens/Social/FDetail';
import Schedule from '../screens/Social/Schedule';
import Store from '../screens/Store/Store';
import MyTabs from './BottomNavigator';

const Stack = createNativeStackNavigator();

export default function StackNavigator() {

    const [showSplashScreen, setshowSplashScreen] = useState(true);
    useEffect(() => {
        setTimeout(() => {
            setshowSplashScreen(false);
        }, 4000);
    }, [])

    const [darkMode, setDarkMode] = useState(false)
    return (
        <NavigationContainer >
            <StatusBar backgroundColor={Colors.bg} barStyle={'dark-content'} translucent={false} />
            <Stack.Navigator>

                {
                    showSplashScreen ?
                        <Stack.Screen
                            name="Splash"
                            component={Splash}
                            options={{ headerShown: false }} />
                        : null
                }
                <Stack.Screen
                    name="TruecallerLogin"
                    component={TruecallerLogin}
                    options={{ headerShown: false }} />
                <Stack.Screen
                    name="Login"
                    component={Login}
                    options={{ headerShown: false }} />

                <Stack.Screen
                    name="MyTabs"
                    component={MyTabs}
                    options={{ headerShown: false }} />

                <Stack.Screen
                    name="Store"
                    component={Store}
                    options={{ headerShown: false }} />
                <Stack.Screen
                    name="Schedule"
                    component={Schedule}
                    options={{ headerShown: false }} />
                <Stack.Screen
                    name="FDetail"
                    component={FDetail}
                    options={{ headerShown: false }} />
                <Stack.Screen
                    name="Media"
                    component={Media}
                    options={{ headerShown: false }} />
                <Stack.Screen
                    name="Post"
                    component={Post}
                    options={{ headerShown: false }} />
                <Stack.Screen
                    name="Event"
                    component={Event}
                    options={{ headerShown: false }} />
                <Stack.Screen
                    name="Following"
                    component={Following}
                    options={{ headerShown: false }} />
                <Stack.Screen
                    name="Review"
                    component={Review}
                    options={{ headerShown: false }} />
                <Stack.Screen
                    name="Detail"
                    component={Detail}
                    options={{ headerShown: false }} />
                <Stack.Screen
                    name="Home"
                    component={Home}
                    options={{ headerShown: false }} />
                <Stack.Screen
                    name="Notify"
                    component={Notify}
                    options={{ headerShown: false }} />
                <Stack.Screen
                    name="NDetail"
                    component={NDetail}
                    options={{ headerShown: false }} />
                <Stack.Screen
                    name="Overview"
                    component={Overview}
                    options={{ headerShown: false }} />

                <Stack.Screen
                    name="Start"
                    component={Start}
                    options={{ headerShown: false }} />
                <Stack.Screen
                    name="Otp"
                    component={Otp}
                    options={{ headerShown: false }} />

                <Stack.Screen
                    name="Account"
                    component={Account}
                    options={{ headerShown: false }} />

                <Stack.Screen
                    name="LeaderB"
                    component={LeaderB}
                    options={{ headerShown: false }} />

                <Stack.Screen
                    name="User"
                    component={User}
                    options={{ headerShown: false }} />

                <Stack.Screen
                    name="Favourite"
                    component={Favourite}
                    options={{ headerShown: false }} />

                <Stack.Screen
                    name="Team"
                    component={Team}
                    options={{ headerShown: false }} />

                <Stack.Screen
                    name="Edit"
                    component={Edit}
                    options={{ headerShown: false }} />

                <Stack.Screen
                    name="List"
                    component={List}
                    options={{ headerShown: false }} />

                <Stack.Screen
                    name="Message"
                    component={Message}
                    options={{ headerShown: false }} />

                <Stack.Screen
                    name="Desc"
                    component={Desc}
                    options={{ headerShown: false }} />

                <Stack.Screen
                    name="SResult"
                    component={SResult}
                    options={{ headerShown: false }} />

                <Stack.Screen
                    name="Search"
                    component={Search}
                    options={{ headerShown: false }} />

                <Stack.Screen
                    name="Sugest"
                    component={Sugest}
                    options={{ headerShown: false }} />

                <Stack.Screen
                    name="Gift"
                    component={Gift}
                    options={{ headerShown: false }} />

                <Stack.Screen
                    name="Info"
                    component={Info}
                    options={{ headerShown: false }} />

                <Stack.Screen
                    name="Reward"
                    component={Reward}
                    options={{ headerShown: false }} />

                <Stack.Screen
                    name="Tag"
                    component={Tag}
                    options={{ headerShown: false }} />

                <Stack.Screen
                    name="Signup"
                    component={Signup}
                    options={{ headerShown: false }} />



                <Stack.Screen
                    name="Setting"
                    component={Setting}
                    options={{ headerShown: false }} />

            </Stack.Navigator>
        </NavigationContainer>
    )
}