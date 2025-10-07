import React from "react";
import { View, Text, TextInput, StyleSheet, TextInputProps } from "react-native";
import type { CampoTextoProps } from "../../types/CampoTexto.type";

// Los tipos de React Native usan 'secureTextEntry' y 'keyboardType'
// en lugar de la propiedad 'type' de HTML.

const CampoTexto: React.FC<CampoTextoProps> = ({
    etiqueta,
    valor,
    alCambiar,
    tipo = "text", 
    marcador = "",
    clasesExtra = "", // Esta propiedad ya no se usa en este componente
}) => {
    // Mapear el 'tipo' de web a propiedades de React Native
    const keyboardType = tipo === 'email' ? 'email-address' : 'default';
    const isPassword = tipo === 'password';

    return (
        // Reemplazamos <div> con <View>
        <View style={styles.container}> 
            
            {/* Reemplazamos <label> con <Text> */}
            <Text style={styles.label}>{etiqueta}</Text>
            
            {/* Reemplazamos <input> con <TextInput> */}
            <TextInput
                // 1. Estilos base
                style={styles.inputBase} 
                
                // 2. Props de RN
                keyboardType={keyboardType as TextInputProps['keyboardType']} 
                secureTextEntry={isPassword}
                value={valor}
                onChangeText={alCambiar} // Usa onChangeText en RN
                placeholder={marcador}
                
                // 3. Eliminamos el borde de Android y la capitalización
                underlineColorAndroid="transparent" 
                autoCapitalize="none"
                
                // Nota: Los estilos 'focus' en RN se manejan con props como onFocus/onBlur
            />
        </View>
    );
};

// --- Estilos Nativos de React Native ---
const styles = StyleSheet.create({
    // Equivalente a: flex flex-col w-full
    container: {
        flexDirection: 'column',
        width: '100%',
        marginBottom: 16, // Espacio de separación
    },
    // Equivalente a: text-gray-700 text-base mb-2
    label: {
        color: '#4b5563', // gray-700
        fontSize: 16,     // text-base
        marginBottom: 8,  // mb-2
    },
    // Equivalente a: w-full border border-gray-300 rounded-lg px-4 py-2 text-lg
    inputBase: {
        width: '100%',
        borderWidth: 1,
        borderColor: '#d1d5db', // gray-300
        borderRadius: 8,        // rounded-lg
        paddingHorizontal: 16,  // px-4
        paddingVertical: 8,     // py-2 (reduced for smaller fields)
        fontSize: 18,           // text-lg
        color: '#1f2937',       // Color de texto oscuro
    },
    // Estilos de Foco (focus:ring-2 focus:ring-blue-500) se deben aplicar
    // dinámicamente con useState y las props onFocus/onBlur del TextInput.
});

export default CampoTexto;