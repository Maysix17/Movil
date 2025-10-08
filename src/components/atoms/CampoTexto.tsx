import React from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';
import { TextInputProps } from '../../types/textInput.types';

const CampoTexto: React.FC<TextInputProps> = ({ etiqueta, valor, alCambiar, tipo = 'text', marcador }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{etiqueta}</Text>
      <TextInput
        style={styles.input}
        value={valor}
        onChangeText={alCambiar}
        placeholder={marcador}
        secureTextEntry={tipo === 'password'}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  label: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#374151',
  },
  input: {
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    backgroundColor: '#ffffff',
  },
});

export default CampoTexto;