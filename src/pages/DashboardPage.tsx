import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  StatusBar,
} from "react-native";
import MenuO from "../components/organisms/MenuO";

const DashboardPage = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#22c55e" />

      {/* Header con botón hamburguesa */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.menuButton}
          onPress={() => setIsMenuOpen(true)}
        >
          <Text style={styles.menuIcon}>☰</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>AgroTic</Text>
        <View style={styles.headerRight} />
      </View>

      {/* Botón hamburguesa flotante (similar al web) - solo mostrar si menú cerrado */}
      {!isMenuOpen && (
        <TouchableOpacity
          style={styles.floatingMenuButton}
          onPress={() => setIsMenuOpen(true)}
        >
          <Text style={styles.floatingMenuIcon}>☰</Text>
        </TouchableOpacity>
      )}

      {/* Contenido principal */}
      <View style={styles.content}>
        <Text style={styles.welcomeText}>¡Bienvenido al Dashboard!</Text>
        <Text style={styles.subtitle}>Sistema de Gestión Agrícola</Text>

        {/* Cards de resumen */}
        <View style={styles.cardsContainer}>
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Cultivos</Text>
            <Text style={styles.cardValue}>12</Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.cardTitle}>Inventario</Text>
            <Text style={styles.cardValue}>45</Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.cardTitle}>IOT</Text>
            <Text style={styles.cardValue}>8</Text>
          </View>
        </View>
      </View>

      {/* Menú lateral */}
      <MenuO isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f3f4f6",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#22c55e",
    paddingHorizontal: 16,
    paddingVertical: 16, // Más padding vertical
    paddingTop: 50, // Más espacio desde arriba
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
  },
  menuButton: {
    padding: 8,
  },
  menuIcon: {
    fontSize: 20,
    color: "#ffffff",
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#ffffff",
  },
  headerRight: {
    width: 40, // Para balancear el layout
  },
  floatingMenuButton: {
    position: "absolute",
    top: 50, // Más abajo
    left: 16,
    backgroundColor: "#f3f4f6", // bg-gray-100
    padding: 10, // Más padding
    borderRadius: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 3,
    zIndex: 10,
  },
  floatingMenuIcon: {
    fontSize: 20,
    color: "#374151", // text-gray-800
  },
  content: {
    flex: 1,
    padding: 20,
  },
  welcomeText: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#111827",
    textAlign: "center",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: "#6b7280",
    textAlign: "center",
    marginBottom: 32,
  },
  cardsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  card: {
    flex: 1,
    backgroundColor: "#ffffff",
    borderRadius: 12,
    padding: 16,
    marginHorizontal: 4,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardIcon: {
    fontSize: 32,
    marginBottom: 8,
  },
  cardTitle: {
    fontSize: 14,
    color: "#6b7280",
    marginBottom: 4,
  },
  cardValue: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#111827",
  },
});

export default DashboardPage;