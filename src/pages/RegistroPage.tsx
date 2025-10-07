// src/pages/RegistroPage.tsx
import React from "react";
// 💡 Importamos ScrollView y View
import { SafeAreaView, ScrollView, StyleSheet, View, Image } from "react-native"; 
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

import RegistroForm from "../components/organisms/RegistroO";
import type { RootStackParamList } from '../types/Navegacion.types';
import logo from "../assets/AgroTic.png"; 

// Tipado de la prop de navegación para esta pantalla
type RegistroPageNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Registro'>;


const RegistroPage = () => {
    const navigation = useNavigation<RegistroPageNavigationProp>();

    const goToLogin = () => {
        navigation.navigate('Login');
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            {/* ✅ RESTAURAMOS EL SCROLLVIEW */}
            <ScrollView contentContainerStyle={styles.scrollViewContent}> 

                <View style={styles.contentWrapper}>
                    
                    <Image
                        source={logo}
                        style={styles.logo}
                        resizeMode="contain"
                    />
                    
                    <RegistroForm onGoToLogin={goToLogin} />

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
    //  ESTILO CLAVE: Permite el crecimiento y centra el contenido.
    //    Si el contenido es más largo que la pantalla, permite el scroll.
    scrollViewContent: {
        flexGrow: 1, // Permite que el contenido ocupe todo el espacio disponible
        justifyContent: 'center', // Centra verticalmente si el contenido cabe
        alignItems: 'center',
        paddingVertical: 30, // Margen vertical generoso para el scroll
    },
    contentWrapper: {
        width: '100%',
        alignItems: 'center',
    },
    // Logo grande (ya no hay restricciones de espacio)
    logo: {
        width: 200, 
        height: 200,
        marginBottom: 1, 
    }
});

export default RegistroPage;