import React, { useState } from "react";
import { View, Text, StyleSheet } from "react-native";
import CambioContraCampos from "../molecules/CambioContraM";
import CustomButton from "../atoms/Boton";
import { resetPassword } from "../../services/RecuperarContra";

interface CambioContraFormProps {
    token: string;
    onSuccess: () => void;
}

const CambioContraForm: React.FC<CambioContraFormProps> = ({ token, onSuccess }) => {
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [error, setError] = useState<string>("");
    const [successMessage, setSuccessMessage] = useState<string>("");
    const [isLoading, setIsLoading] = useState<boolean>(false);

    // Manejo de errores específicos por campo
    const [errors, setErrors] = useState<{
        newPassword?: string;
        confirmPassword?: string;
    }>({});

    const handleSubmit = async () => {
        setError("");
        setErrors({});
        setSuccessMessage("");

        const newErrors: typeof errors = {};

        if (!newPassword) newErrors.newPassword = "La contraseña es obligatoria.";
        if (!confirmPassword) newErrors.confirmPassword = "Debes confirmar la contraseña.";

        if (newPassword && confirmPassword && newPassword !== confirmPassword) {
            newErrors.confirmPassword = "Las contraseñas no coinciden.";
        }

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }

        if (!token) {
            setError("Token inválido o expirado. Por favor, solicita un nuevo enlace de recuperación.");
            return;
        }

        setIsLoading(true);
        try {
            await resetPassword(token, newPassword, confirmPassword);
            setSuccessMessage("¡Contraseña actualizada correctamente! Ya puedes iniciar sesión.");
            setNewPassword("");
            setConfirmPassword("");
            // Navigate to login after a delay
            setTimeout(() => {
                onSuccess();
            }, 2000);
        } catch (error: any) {
            setError(error.response?.data?.message || "Error al actualizar la contraseña.");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Restablecer Contraseña</Text>

            <CambioContraCampos
                newPassword={newPassword} setNewPassword={setNewPassword}
                confirmPassword={confirmPassword} setConfirmPassword={setConfirmPassword}
                errors={errors}
            />

            {/* Mensajes de error o éxito */}
            {error && <Text style={styles.errorText}>{error}</Text>}
            {successMessage && <Text style={styles.successText}>{successMessage}</Text>}

            <View style={styles.buttonWrapper}>
                <CustomButton text="Cambiar contraseña" onClick={handleSubmit} disabled={isLoading} />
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
    errorText: {
        color: '#ef4444', // red-500
        fontSize: 14,
        textAlign: 'center',
        marginTop: 8,
    },
    successText: {
        color: '#22c55e', // green-500
        fontSize: 14,
        textAlign: 'center',
        marginTop: 8,
    },
});

export default CambioContraForm;