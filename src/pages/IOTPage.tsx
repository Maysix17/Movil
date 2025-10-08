import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Alert,
  FlatList,
  RefreshControl,
  ActivityIndicator,
} from "react-native";
import MenuO from "../components/organisms/MenuO";
import Boton from "../components/atoms/Boton";
import { sensorService, SensorItem } from "../services/sensorService";

const IOTPage = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [sensores, setSensores] = useState<SensorItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadSensores();
  }, []);

  const loadSensores = async () => {
    setLoading(true);
    try {
      const data = await sensorService.getAll();
      setSensores(data);
      setError(null);
    } catch (err) {
      console.error("Error loading sensores:", err);
      setError("No se pudieron cargar los sensores");
      Alert.alert("Error", "No se pudieron cargar los sensores");
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadSensores();
    setRefreshing(false);
  };

  const handleSensorAction = (sensor: SensorItem, action: string) => {
    const tipoSensor = sensor.tipoSensor?.nombre || 'Sin tipo';
    const zona = sensor.zona?.nombre || 'Sin zona';

    Alert.alert(
      "Acción",
      `¿Qué deseas hacer con ${sensor.nombre}?`,
      [
        { text: "Ver Historial", onPress: () => Alert.alert("Historial", `Historial de ${sensor.nombre}`) },
        { text: "Configurar", onPress: () => Alert.alert("Configurar", "Configuración del sensor") },
        { text: "Calibrar", onPress: () => Alert.alert("Calibrar", "Calibración del sensor") },
        { text: sensor.estado === 1 ? "Desactivar" : "Activar",
          onPress: () => Alert.alert("Estado", `Sensor ${sensor.estado === 1 ? "desactivado" : "activado"}`) },
        { text: "Cancelar", style: "cancel" },
      ]
    );
  };

  const renderSensorItem = ({ item }: { item: SensorItem }) => {
    const tipoSensor = item.tipoSensor?.nombre || 'Sin tipo';
    const zona = item.zona?.nombre || 'Sin zona';

    return (
      <TouchableOpacity
        style={styles.sensorCard}
        onPress={() => handleSensorAction(item, "view")}
      >
        <View style={styles.sensorHeader}>
          <Text style={styles.sensorName}>{item.nombre}</Text>
          <View style={[
            styles.statusIndicator,
            item.estado === 1 ? styles.statusActive : styles.statusInactive
          ]} />
        </View>

        <View style={styles.sensorDetails}>
          <Text style={styles.sensorType}>{tipoSensor}</Text>
          <Text style={styles.sensorValue}>
            Coordenadas: ({item.coorX}, {item.coorY})
          </Text>
          <Text style={styles.sensorLastReading}>
            Instalación: {item.fechaInstalacion ? new Date(item.fechaInstalacion).toLocaleDateString() : 'No definida'}
          </Text>
          <Text style={styles.sensorLastReading}>
            Zona: {zona}
          </Text>
        </View>

        <View style={styles.sensorActions}>
          <Boton text="Ver Datos" onClick={() => handleSensorAction(item, "data")} />
          <Boton text="Configurar" onClick={() => handleSensorAction(item, "config")} />
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.menuButton}
          onPress={() => setIsMenuOpen(true)}
        >
          <Text style={styles.menuIcon}>☰</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>IOT - Sensores</Text>
        <View style={styles.headerRight} />
      </View>

      {/* Botón hamburguesa flotante */}
      <TouchableOpacity
        style={styles.floatingMenuButton}
        onPress={() => setIsMenuOpen(true)}
      >
        <Text style={styles.floatingMenuIcon}>☰</Text>
      </TouchableOpacity>

      <ScrollView
        style={styles.content}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {/* Resumen */}
        <View style={styles.summaryContainer}>
          <Text style={styles.sectionTitle}>Resumen del Sistema</Text>
          <View style={styles.summaryCards}>
            <View style={styles.summaryCard}>
              <Text style={styles.summaryValue}>{sensores.filter(s => s.estado === 1).length}</Text>
              <Text style={styles.summaryLabel}>Sensores Activos</Text>
            </View>
            <View style={styles.summaryCard}>
              <Text style={styles.summaryValue}>{sensores.length}</Text>
              <Text style={styles.summaryLabel}>Total Sensores</Text>
            </View>
            <View style={styles.summaryCard}>
              <Text style={styles.summaryValue}>
                {sensores.filter(s => s.estado === 1).length}/{sensores.length}
              </Text>
              <Text style={styles.summaryLabel}>Estado</Text>
            </View>
          </View>
        </View>

        {/* Lista de Sensores */}
        <View style={styles.sensoresContainer}>
          <Text style={styles.sectionTitle}>Sensores ({sensores.length})</Text>

          {loading ? (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color="#22c55e" />
              <Text style={styles.loadingText}>Cargando sensores...</Text>
            </View>
          ) : error ? (
            <Text style={styles.errorText}>{error}</Text>
          ) : sensores.length === 0 ? (
            <Text style={styles.emptyText}>No hay sensores configurados</Text>
          ) : (
            <FlatList
              data={sensores}
              renderItem={renderSensorItem}
              keyExtractor={(item) => item.id}
              showsVerticalScrollIndicator={false}
            />
          )}
        </View>
      </ScrollView>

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
    paddingVertical: 12,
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
    width: 40,
  },
  content: {
    flex: 1,
    padding: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#111827",
    marginBottom: 16,
  },
  summaryContainer: {
    marginBottom: 20,
  },
  summaryCards: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  summaryCard: {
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
  summaryValue: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#22c55e",
    marginBottom: 4,
  },
  summaryLabel: {
    fontSize: 12,
    color: "#6b7280",
    textAlign: "center",
  },
  sensoresContainer: {
    flex: 1,
  },
  sensorCard: {
    backgroundColor: "#ffffff",
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  sensorHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  sensorName: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#111827",
    flex: 1,
  },
  statusIndicator: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  statusActive: {
    backgroundColor: "#22c55e",
  },
  statusInactive: {
    backgroundColor: "#ef4444",
  },
  sensorDetails: {
    marginBottom: 12,
  },
  sensorType: {
    fontSize: 14,
    color: "#6b7280",
    marginBottom: 4,
  },
  sensorValue: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#22c55e",
    marginBottom: 4,
  },
  sensorLastReading: {
    fontSize: 12,
    color: "#9ca3af",
  },
  sensorActions: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  loadingText: {
    textAlign: "center",
    fontSize: 16,
    color: "#6b7280",
    padding: 20,
  },
  emptyText: {
    textAlign: "center",
    fontSize: 16,
    color: "#6b7280",
    padding: 20,
  },
  floatingMenuButton: {
    position: "absolute",
    top: 16,
    left: 16,
    backgroundColor: "#f3f4f6", // bg-gray-100
    padding: 8,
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
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  errorText: {
    textAlign: "center",
    fontSize: 16,
    color: "#ef4444",
    padding: 20,
  },
});

export default IOTPage;