import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native"; 
import CampoTexto from "../atoms/CampoTexto"; 
import type { LoginProps } from "../../types/Login.type"; 
import type { RegistroErrores } from "../../types/RegistroError.types"; 
// HOOKS DE NAVEGACIÓN
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
//  IMPORTAR EL TIPO DE NAVEGACIÓN EXTERNO Y CENTRALIZADO
import type { RootStackParamList } from '../../types/navegacion.types'; 

// Usamos el tipo centralizado para tipar el hook
type LoginScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Login'>;


const Login: React.FC<LoginProps & { errores?: RegistroErrores }> = ({
    dni, setDni,
    password, setPassword,
    errores = {},
    // onGoToRegistro se queda en las props aunque ya no se use aquí,
    // por si es requerida en LoginProps. Solo se usa en el Organismo.
}) => {
    // 💡 La Molécula obtiene la función de navegación directamente (Autonomía)
    const navigation = useNavigation<LoginScreenNavigationProp>();
    
    const goToRecuperar = () => {
        // La ruta 'RecuperarContraseña' está definida en navegacion.types.ts
        navigation.navigate('RecuperarContraseña'); 
    };

    return (
        <View style={styles.container}> 
            
            {/* Campo DNI */}
            {dni !== undefined && setDni && (
                <View style={styles.inputWrapper}>
                    <CampoTexto
                        etiqueta="DNI"
                        valor={dni}
                        alCambiar={setDni} 
                        marcador="Ingrese DNI"
                    />
                    {errores.dni && <Text style={styles.errorText}>{errores.dni}</Text>}
                </View>
            )}

            {/* Campo Contraseña */}
            {password !== undefined && setPassword && (
                <View style={styles.inputWrapper}>
                    <CampoTexto
                        etiqueta="Contraseña"
                        tipo="password"
                        valor={password}
                        alCambiar={setPassword} 
                        marcador="Ingrese contraseña"
                    />
                    {errores.password && <Text style={styles.errorText}>{errores.password}</Text>}
                </View>
            )}


        </View>
    );
};

// --- Estilos Nativos de React Native ---
const styles = StyleSheet.create({

    container: {
        flexDirection: 'column',
        // Asegura un buen espacio entre DNI y Contraseña
        gap: 16, 
        width: '100%',
        maxWidth: 384, 
        alignSelf: 'center', 
        padding: 16, 
    },
    inputWrapper: {
        width: '100%',
    },
    errorText: {
        color: '#ef4444', 
        fontSize: 14, 
        marginTop: 4, 
    },
    // Estilos para el enlace de Recuperar Contraseña
    recoverLinkWrapper: {
        // Ajustado para estar justo debajo del input de contraseña
        marginTop: -10, 
        marginBottom: 10, 
        alignSelf: 'flex-end', // Alineado a la derecha
        padding: 5,
    },
    recoverLinkText: {
        fontSize: 14,
        color: '#1d4ed8', 
        textDecorationLine: 'underline',
    },
    // Los estilos de registro que estaban en la molécula original (los dejamos, aunque no se usen aquí)
    registroLinkWrapper: {
        marginTop: 10,
        alignSelf: 'flex-start',
    },
    registroLinkText: {
        color: '#2563eb', 
        fontSize: 14,
        textDecorationLine: 'underline',
    },
});

export default Login;