// src/pages/ResetPasswordPage.tsx
import React from "react";
import { SafeAreaView, ScrollView, StyleSheet, View, Image } from "react-native";
import { useNavigation, useRoute } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

import CambioContraForm from "../components/organisms/CambioContraO";
import type { RootStackParamList } from '../types/Navegacion.types';
import logo from "../assets/AgroTic.png";

// Tipado de la prop de navegación para esta pantalla
type CambioContraPageNavigationProp = NativeStackNavigationProp<RootStackParamList, 'CambioContraseña'>;

const CambioContraPage = () => {
    const navigation = useNavigation<CambioContraPageNavigationProp>();
    const route = useRoute();
    const { token } = route.params as { token: string };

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

                    <CambioContraForm token={token} onSuccess={goToLogin} />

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

export default CambioContraPage;