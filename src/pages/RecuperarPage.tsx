// src/pages/RecuperarPage.tsx
import React from "react";
import { SafeAreaView, ScrollView, StyleSheet, View, Image } from "react-native";
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

import RecuperarForm from "../components/organisms/RecuperarO";
import type { RootStackParamList } from '../types/Navegacion.types';
import logo from "../assets/AgroTic.png";

// Tipado de la prop de navegación para esta pantalla
type RecuperarPageNavigationProp = NativeStackNavigationProp<RootStackParamList, 'RecuperarContraseña'>;


const RecuperarPage = () => {
    const navigation = useNavigation<RecuperarPageNavigationProp>();

    const goToLogin = () => {
        navigation.navigate('Login');
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            <ScrollView contentContainerStyle={styles.scrollViewContent}>

                <View style={styles.contentWrapper}>

                    <Image
                        source={logo}
                        style={styles.logo}
                        resizeMode="contain"
                    />

                    <RecuperarForm onGoToLogin={goToLogin} />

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
        justifyContent: 'flex-start',
        alignItems: 'center',
        paddingVertical: 15,
    },
    contentWrapper: {
        width: '100%',
        alignItems: 'center',
    },
    logo: {
        width: 200,
        height: 200,
        marginBottom: 1,
    }
});

export default RecuperarPage;