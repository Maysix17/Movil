import React from "react";
import { SafeAreaView, ScrollView, StyleSheet, View, Image } from "react-native"; 
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

import LoginForm from "../components/organisms/LoginO";
import type { RootStackParamList } from '../types/navegacion.types';

import logo from "../assets/AgroTic.png"; 

type LoginPageNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Login'>;

const LoginPage = () => {
    const navigation = useNavigation<LoginPageNavigationProp>();

    const goToRegistro = () => {
        navigation.navigate('Registro');
    };

    const goToRecuperar = () => {
        navigation.navigate('RecuperarContraseña');
    };

    const goToDashboard = () => {
        navigation.navigate('Dashboard');
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            <ScrollView contentContainerStyle={styles.scrollViewContent}>
                <View style={styles.contentWrapper}>

                    {/* Componente Imagen */}
                    <Image
                        source={logo}
                        style={styles.logo}
                        resizeMode="contain" 
                    />

                    <LoginForm
                        onGoToRegistro={goToRegistro}
                        onRecoverPassword={goToRecuperar}
                        onLoginSuccess={goToDashboard}
                    />

                </View>
            </ScrollView>
        </SafeAreaView>
    );
};

// --- Estilos Nativos de React Native ---
const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: '#f3f4f6',
    },
    scrollViewContent: {
        flexGrow: 1,
        //  CAMBIO IMPORTANTE AQUÍ: Si hay poco espacio, alinea al inicio
        //    Esto evita que el contenido se vaya muy abajo si no cabe todo centrado.
        justifyContent: 'flex-start', // Antes: 'center'. Si el contenido es alto, mejor alinear arriba.
        
        alignItems: 'center',
        
        //  REDUCIMOS ESTE ESPACIO para ganar altura
        paddingVertical: 15, // Antes: 32. Menos padding vertical para más espacio.
    },
    contentWrapper: {
        width: '100%',
        alignItems: 'center',
    },
    //  ESTILOS DEL LOGO AJUSTADOS PARA SER MÁS GRANDE
    logo: {
        width: 200, // Logo más grande (ajusta a tu gusto, por ejemplo 220, 240)
        height: 200, // Mantiene la proporción para un logo cuadrado
        marginBottom: 20, // Un margen inferior moderado
    }
});

export default LoginPage;