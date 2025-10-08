import React, { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, Alert } from "react-native";
import LoginCampos from "../molecules/LoginM";
import CustomButton from "../atoms/Boton";
import type { RegistroErrores } from "../../types/RegistroError.types";
import { loginUser } from "../../services/authService";
import type { LoginPayload } from "../../types/auth";

interface LoginFormProps {
    onGoToRegistro: () => void;
    onRecoverPassword: () => void;
    onLoginSuccess: () => void;
}

// 2. APLICAMOS LA INTERFAZ Y RECIBIMOS AMBAS PROPS
const LoginForm: React.FC<LoginFormProps> = ({ onGoToRegistro, onRecoverPassword, onLoginSuccess }) => {
    const [dni, setDni] = useState("");
    const [password, setPassword] = useState("");
    const [errores, setErrores] = useState<RegistroErrores>({});

    const validar = () => {
        const nuevoErrores: RegistroErrores = {};
        if (!dni.trim()) nuevoErrores.dni = "El DNI es obligatorio";
        if (!password.trim()) nuevoErrores.password = "La contraseña es obligatoria";
        setErrores(nuevoErrores);
        return Object.keys(nuevoErrores).length === 0;
    };

    const handleSubmit = async () => {
        if (!validar()) {
            return;
        }
        // For testing, directly navigate to Dashboard
        console.log("Login successful");
        Alert.alert("Éxito", "Inicio de sesión exitoso");
        // Navigate to Dashboard
        onLoginSuccess();
        /*
        try {
            const loginData: LoginPayload = {
                dni: parseInt(dni),
                password,
            };
            await loginUser(loginData);
            console.log("Login successful");
            Alert.alert("Éxito", "Inicio de sesión exitoso");
            // Navigate to Dashboard
            onLoginSuccess();
        } catch (error: any) {
            console.error("Login error:", error);
            const message = error.response?.data?.message || "Error al iniciar sesión";
            Alert.alert("Error", message);
        }
        */
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Inicia Sesión</Text>

            <LoginCampos
                dni={dni} setDni={setDni}
                password={password} setPassword={setPassword}
                errores={errores}
            />

            <View style={styles.buttonWrapper}>
                <CustomButton text="Iniciar Sesión" onClick={handleSubmit} />
            </View>

            {/* AGRUPAMOS AMBOS ENLACES EN UN SOLO CONTENEDOR */}
            <View style={styles.linksWrapper}>

                {/* Enlace 1: Recuperar Contraseña */}
                <TouchableOpacity onPress={onRecoverPassword} style={styles.linkWrapper}>
                    <Text style={styles.linkText}>
                        ¿Olvidaste tu contraseña? <Text style={styles.linkTextStrong}>Recupérala aquí.</Text>
                    </Text>
                </TouchableOpacity>

                {/* Enlace 2: Registrarse */}
                <TouchableOpacity onPress={onGoToRegistro} style={styles.linkWrapper}>
                    <Text style={styles.linkText}>
                        ¿No tienes cuenta? <Text style={styles.linkTextStrong}>Regístrate aquí.</Text>
                    </Text>
                </TouchableOpacity>

            </View>

        </View>
    );
};

// --- Estilos Nativos de React Native ---
const styles = StyleSheet.create({
    container: {
        padding: 16,
        backgroundColor: '#ffffff',
        borderRadius: 8,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.15,
        shadowRadius: 3,
        elevation: 5,
        width: '100%',
        maxWidth: 448,
        alignSelf: 'center',
    },
    title: {
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 16,
        textAlign: 'center',
        color: '#1f2937',
    },
    buttonWrapper: {
        marginTop: 10,
    },
    // NUEVO: Contenedor para agrupar los dos enlaces (Registro y Recuperar)
    linksWrapper: {
        marginTop: 15,
        // Por defecto, se apilarán verticalmente
    },
    // Estilos reutilizados para ambos enlaces
    linkWrapper: {
        marginTop: 5, // Espacio vertical entre los dos enlaces (Registro y Recuperar)
        padding: 5,
        alignSelf: 'center'
    },
    linkText: {
        fontSize: 14,
        color: '#4b5563',
    },
    linkTextStrong: {
        color: '#1d4ed8',
        fontWeight: 'bold',
        textDecorationLine: 'underline',
    }
});

export default LoginForm;