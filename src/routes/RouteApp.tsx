import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Linking } from 'react-native';

// Importa tus páginas ya migradas (asumiendo que las tienes)
import RegistroPage from '../pages/RegistroPage';
import LoginPage from '../pages/LoginPage';
import RecuperarPage from '../pages/RecuperarPage';
import CambioContraPage from '../pages/CambioContraPage';
import ActividadesPage from '../pages/ActividadesPage';
import DashboardPage from '../pages/DashboardPage';
import CultivosPage from '../pages/CultivosPage';
import InventarioPage from '../pages/InventarioPage';
import IOTPage from '../pages/IOTPage';
// Si no tienes LoginPage aún, crea un archivo placeholder simple.

// Crea tu navegador Stack
const Stack = createNativeStackNavigator();

// Configuración de deep linking
const linking = {
  prefixes: ['movil://'],
  config: {
    screens: {
      CambioContraseña: 'reset-password',
    },
  },
};

export default function App() {
  return (
    // 1. Envuelve toda la aplicación en el NavigationContainer
    <NavigationContainer linking={linking}>
      
      {/* 2. Define las rutas dentro del Stack.Navigator */}
      <Stack.Navigator 
          // Oculta el encabezado nativo que no necesitamos
          screenOptions={{ headerShown: false }} 
          // La primera ruta que se carga
          initialRouteName="Login" 
      >
        
        {/* Ruta para la pantalla de Login */}
        <Stack.Screen name="Login" component={LoginPage} />
        
        {/* Ruta para la pantalla de Registro */}
        <Stack.Screen name="Registro" component={RegistroPage} />

        {/* Ruta para la pantalla de Recuperar Contraseña */}
        <Stack.Screen name="RecuperarContraseña" component={RecuperarPage} />

        {/* Ruta para el Dashboard */}
        <Stack.Screen name="Dashboard" component={DashboardPage} />

        {/* Ruta para Cultivos */}
        <Stack.Screen name="Cultivos" component={CultivosPage} />

        {/* Ruta para Inventario */}
        <Stack.Screen name="Inventario" component={InventarioPage} />

        {/* Ruta para IOT */}
        <Stack.Screen name="IOT" component={IOTPage} />

        {/* Ruta para la pantalla de Cambiar Contraseña */}
        <Stack.Screen name="CambioContraseña" component={CambioContraPage} />

        {/* Ruta para la pantalla de Actividades */}
        <Stack.Screen name="Actividades" component={ActividadesPage} />

        {/* Agrega más rutas aquí */}
        
      </Stack.Navigator>
      
    </NavigationContainer>
  );
}