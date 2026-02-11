import { StyleSheet, Dimensions } from "react-native";
import { Colors } from "./color";

const width = Dimensions.get('screen').width
const height = Dimensions.get('screen').height

export default StyleSheet.create({
    area: {
        flex: 1,
        backgroundColor:Colors.bg
    },
    main: {
        flex: 1,
        paddingHorizontal: 20,
        backgroundColor:Colors.bg
    },
    title: {
        fontSize: 30,
        color: Colors.txt,
        fontFamily: 'SF-Pro-Display-Bold'
    },

    apptitle: {
        fontSize: 22,
        color: Colors.txt,
        fontFamily: 'SF-Pro-Display-Bold'
    },
    r22: {
        fontSize: 22,
        color: Colors.primary,
        fontFamily: 'SF-Pro-Display-Regular'
    },
    subtitle: {
        fontSize: 20,
        fontFamily: 'SF-Pro-Display-Bold',
        color: Colors.txt,
    },

    r10: {
        fontSize: 10,
        color: Colors.txt,
        fontFamily: 'SF-Pro-Display-Regular',
    },
    s10: {
        fontSize: 10,
        color: Colors.txt,
        fontFamily: 'SF-Pro-Display-SemiBold',
    },
    m10: {
        fontSize: 10,
        color: Colors.txt,
        fontFamily: 'SF-Pro-Display-Medium',
    },
    b10: {
        fontSize: 10,
        color: Colors.txt,
        fontFamily: 'SF-Pro-Display-Bold',
    },


    r12: {
        fontSize: 12,
        color: Colors.txt,
        fontFamily: 'SF-Pro-Display-Regular',
    },
    s12: {
        fontSize: 12,
        color: Colors.txt,
        fontFamily: 'SF-Pro-Display-SemiBold',
    },
    m12: {
        fontSize: 12,
        color: Colors.txt,
        fontFamily: 'SF-Pro-Display-Medium',
    },
    b12: {
        fontSize: 12,
        color: Colors.txt,
        fontFamily: 'SF-Pro-Display-Bold',
    },

    r14: {
        fontSize: 14,
        color: Colors.txt,
        fontFamily: 'SF-Pro-Display-Regular',
    },
    s14: {
        fontSize: 14,
        color: Colors.txt,
        fontFamily: 'SF-Pro-Display-SemiBold',
    },
    m14: {
        fontSize: 14,
        color: Colors.txt,
        fontFamily: 'SF-Pro-Display-Medium',
    },
    b14: {
        fontSize: 14,
        color: Colors.txt,
        fontFamily: 'SF-Pro-Display-Bold',
    },


    r16: {
        fontSize: 16,
        color: Colors.txt,
        fontFamily: 'SF-Pro-Display-Regular'
    },
    s16: {
        fontSize: 16,
        color: Colors.txt,
        fontFamily: 'SF-Pro-Display-SemiBold',
    },
    m16: {
        fontSize: 16,
        color: Colors.txt,
        fontFamily: 'SF-Pro-Display-Medium',
    },
    b16: {
        fontSize: 16,
        color: Colors.txt,
        fontFamily: 'SF-Pro-Display-Bold'
    },

    r18: {
        fontSize: 18,
        color: Colors.txt,
        fontFamily: 'SF-Pro-Display-Regular'
    },
    s18: {
        fontSize: 18,
        color: Colors.txt,
        fontFamily: 'SF-Pro-Display-SemiBold',
    },
    m18: {
        fontSize: 18,
        color: Colors.txt,
        fontFamily: 'SF-Pro-Display-Medium',
    },
    b18: {
        fontSize: 16,

        color: Colors.txt,
        fontFamily: 'SF-Pro-Display-Bold'
    },

    txtinput: {
        height: 48,
        flexDirection: 'row',
        alignItems: 'center',
        borderRadius: 8,
        paddingHorizontal: 15,
        borderColor:'#8F92A120',
        borderWidth:2
    },
    inputContainer: {
        alignItems: 'center',
        flexDirection: 'row',
        borderRadius: 8,
        paddingHorizontal: 15,
        height: 48,
        backgroundColor: '#8F92A120'
    },

    btn: {
        backgroundColor: Colors.primary,
        height: 56,
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
    },

    btntxt: {
        fontSize: 14,
        color: Colors.secondary,
        fontFamily: 'SF-Pro-Display-Bold'
    },

    box: {
        backgroundColor: '#F7F7F7',
        borderRadius: 32,
        padding: 20,
    },

    box1: {
        backgroundColor: '#F7F7F7',
        borderRadius: 16,
        padding: 15,

    },

    box2: {
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        padding: 15,
    },
    
    box3:{
        borderRadius:8,
        backgroundColor:Colors.primary,
        height:44,
        width:56,
    },

    boxo: {
        borderWidth: 1,
        borderColor: '#8F92A120',
        borderRadius: 16,
        padding: 15,
    },

    follow: {
        height: 25,
        width: 72,
        borderRadius: 8,
        backgroundColor: '#0ABAC997',
        alignItems: 'center',
        justifyContent: 'center'
    },

    icon: {
        height: 48,
        width: 48,
        borderRadius: 25,
        backgroundColor: '#0ABAC9',
        alignItems: 'center',
        justifyContent: 'center'
    },

    icon1: {
        height: 48,
        width: 48,
        borderRadius: 8,
        backgroundColor: '#8F92A120',
        alignItems: 'center',
        justifyContent: 'center'
    },

    icon2: {
        height: 40,
        width: 40,
        borderRadius: 20,
        backgroundColor: '#8F92A1',
        alignItems: 'center',
        justifyContent: 'center'
    },


    chip: {
        borderRadius: 8,
        backgroundColor: '#8F92A120',
        height: 32,
        flex:1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent:'center',
    },

    chip1: {
        borderRadius: 8,
        backgroundColor: '#1E1F20',
        height: 24,
        width:80,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent:'center',
    },

    list: {
        flexDirection: 'row',
        alignItems: 'center',
    },

    list1: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between'
    },

    divider: {
        height: 1,
        backgroundColor: '#8F92A120',
        marginHorizontal: 0,
        marginVertical: 15,
    },

    indicator: {
        height: 10,
        width: 10,
        borderRadius: 20,
        backgroundColor: '#E4E4E4',
        marginHorizontal: 5
    },

    shadow: {
        shadowColor: Colors.active,
        shadowOffset: {
            width: 2,
            height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 10,
        elevation: 5,
        backgroundColor: Colors.bg,

    },

    dividertxt: {
        color: Colors.disable,
        fontFamily: 'SF-Pro-Display-Regular'
    },

    verticaldivider: {
        height: '10%',
        width: 1,
    },

    modalcontainer: {
        flex: 1,
        borderRadius: 20,
        paddingHorizontal: 15,
        marginVertical: 140,
        paddingTop: 15,
        marginHorizontal: -10,
        alignSelf: 'center',
    },

    categoryTextSelected: {
        paddingBottom: 7,
        paddingHorizontal: 10,
        borderRadius: 7,
        paddingTop: 7,
        // borderWidth: 0,
        backgroundColor: Colors.primary,
        borderColor: Colors.primary,
        color: Colors.secondary,
        fontFamily: 'SF-Pro-Display-Medium',
        fontSize: 14,
    },
    categoryText: {
        fontSize: 14,
        color: Colors.active,
        borderWidth: 0,
        backgroundColor: Colors.secondary,
        borderRadius: 7,
        paddingBottom: 7,
        paddingTop: 7,
        paddingHorizontal: 10,
        marginHorizontal: 5,
        fontFamily: 'SF-Pro-Display-Medium'
    },
    categorycontainer: {
        flexDirection: 'row',
        marginTop: 15,
        marginBottom: 15,
        justifyContent: 'space-between',
    },
}

);