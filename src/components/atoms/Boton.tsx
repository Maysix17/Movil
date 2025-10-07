import React from "react";
import { Pressable, Text, View, StyleSheet, ActivityIndicator } from "react-native";
import type { ButtonProps } from "../../types/Boton.types";

// Los valores de color y tamaño ahora son estáticos o vienen de constantes
// Para simplicidad, usamos valores HEX directos aquí.

const CustomButton: React.FC<ButtonProps> = ({
    label,
    text,
    children,
    onClick,
    disabled = false,
    // Eliminamos className, ya que no se usará
    ariaLabel,
}) => {
    const buttonContent = label || text || children;

    return (
        <Pressable
            onPress={onClick}
            disabled={disabled}
            aria-label={ariaLabel}
            // Los estilos se aplican usando la propiedad 'style'
            style={({ pressed }) => [
                styles.buttonBase,
                styles.shadow,
                styles.width,
                disabled && styles.disabled,
                // Aplicamos el efecto de 'active' (pressed)
                pressed && styles.buttonActive,
                // Aplicamos la transformación de 'active'
                { transform: [{ scale: pressed ? 0.95 : 1 }] }
            ]}
        >
            <View style={styles.contentContainer}>
                <Text style={styles.textBase}>
                    {buttonContent}
                </Text>
            </View>
        </Pressable>
    );
};

// --- Estilos Nativos de React Native ---
const styles = StyleSheet.create({
    // Equivalente a: relative bg-green-500 rounded-lg sm:rounded-xl px-4 py-2 sm:px-6 sm:py-3 w-full sm:w-auto
    buttonBase: {
        backgroundColor: '#10b981', // green-500
        borderRadius: 8, // rounded-lg
        paddingHorizontal: 16, // px-4
        paddingVertical: 8,    // py-2
        width: '100%', // w-full
        minWidth: 100, // Simulación de sm:w-auto
        // Transform: scale-100 (estado base)
    },
    // Equivalente a: active:bg-green-600
    buttonActive: {
        backgroundColor: '#059669', // green-600 (para el efecto de presionado)
        // Transformación scale-95 se aplica en el Pressable style
    },
    // Equivalente a: text-white font-semibold text-sm sm:text-lg
    textBase: {
        color: 'white',
        fontWeight: '600', // font-semibold
        fontSize: 14,       // text-sm
    },
    // Equivalente a: shadow-md
    shadow: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
        elevation: 5,
    },
    // Equivalente a: flex-row items-center justify-center gap-2
    contentContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8, // gap-2 (asumiendo 1 unidad de Tailwind es 4px)
    },
    // Equivalente a: disabled:opacity-50
    disabled: {
        opacity: 0.5,
    },
    // Opcional: Esto ya no es necesario si usas w-full / sm:w-auto
    width: {
        // Podrías poner estilos de Media Query aquí si fuera necesario
    }
});

export default CustomButton;