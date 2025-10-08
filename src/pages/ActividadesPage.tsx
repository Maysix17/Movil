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
import CampoTexto from "../components/atoms/CampoTexto";
import { actividadesService, ActividadItem } from "../services/actividadesService";

const ActividadesPage = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [actividades, setActividades] = useState<ActividadItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [filters, setFilters] = useState({
    buscar: "",
    fecha_desde: "",
    fecha_hasta: "",
    estado: "",
  });

  useEffect(() => {
    loadActividades();
  }, []);

  const loadActividades = async () => {
    setLoading(true);
    try {
      const data = await actividadesService.getAll();
      setActividades(data);
      setError(null);
    } catch (err) {
      console.error("Error loading actividades:", err);
      setError("No se pudieron cargar las actividades");
      Alert.alert("Error", "No se pudieron cargar las actividades");
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadActividades();
    setRefreshing(false);
  };

  const handleFilterChange = (key: string, value: string) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    applyFilters(newFilters);
  };

  const applyFilters = (currentFilters: any) => {
    // For now, just reload all data. In a real implementation, you'd filter on the backend
    loadActividades();
  };

  const clearFilters = () => {
    setFilters({
      buscar: "",
      fecha_desde: "",
      fecha_hasta: "",
      estado: "",
    });
    loadActividades();
  };

  const handleActividadAction = (actividad: ActividadItem, action: string) => {
    const nombreActividad = actividad.nombre;
    const variedad = actividad.cultivoVariedadZona?.cultivoXVariedad?.variedad?.nombre || 'Sin variedad';
    const zona = actividad.cultivoVariedadZona?.zona?.nombre || 'Sin zona';

    Alert.alert(
      "Acción",
      `¿Qué deseas hacer con "${nombreActividad}"?`,
      [
        { text: "Ver Detalles", onPress: () => Alert.alert("Detalles", `Descripción: ${actividad.descripcion}\nVariedad: ${variedad}\nZona: ${zona}`) },
        { text: "Editar", onPress: () => Alert.alert("Editar", "Funcionalidad de edición próximamente") },
        { text: "Finalizar", onPress: () => Alert.alert("Finalizar", "Actividad finalizada") },
        { text: "Eliminar", onPress: () => Alert.alert("Eliminar", "¿Estás seguro?", [
          { text: "Cancelar", style: "cancel" },
          { text: "Eliminar", style: "destructive", onPress: () => Alert.alert("Eliminada", "Actividad eliminada") }
        ])},
        { text: "Cancelar", style: "cancel" },
      ]
    );
  };

  const renderActividadItem = ({ item }: { item: ActividadItem }) => {
    const nombreActividad = item.nombre;
    const descripcion = item.descripcion;
    const variedad = item.cultivoVariedadZona?.cultivoXVariedad?.variedad?.nombre || 'Sin variedad';
    const zona = item.cultivoVariedadZona?.zona?.nombre || 'Sin zona';
    const fechaInicio = item.fechaInicio;
    const estado = item.estado || 'en curso';

    return (
      <TouchableOpacity
        style={styles.actividadCard}
        onPress={() => handleActividadAction(item, "view")}
      >
        <View style={styles.actividadHeader}>
          <Text style={styles.actividadTitle}>{nombreActividad}</Text>
          <View style={[
            styles.statusIndicator,
            estado === 'en curso' ? styles.statusActive : styles.statusCompleted
          ]} />
        </View>

        <View style={styles.actividadDetails}>
          <Text style={styles.actividadInfo}>Descripción: {descripcion}</Text>
          <Text style={styles.actividadInfo}>Variedad: {variedad}</Text>
          <Text style={styles.actividadInfo}>Zona: {zona}</Text>
          <Text style={styles.actividadInfo}>
            Fecha inicio: {fechaInicio ? new Date(fechaInicio).toLocaleDateString() : 'No definida'}
          </Text>
          <Text style={styles.actividadInfo}>Estado: {estado}</Text>
        </View>

        <View style={styles.actividadActions}>
          <Boton text="Ver Detalles" onClick={() => handleActividadAction(item, "details")} />
          <Boton text="Editar" onClick={() => handleActividadAction(item, "edit")} />
          <Boton
            text={estado === 'en curso' ? "Finalizar" : "Completada"}
            onClick={() => handleActividadAction(item, "finalize")}
          />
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
        <Text style={styles.headerTitle}>Actividades</Text>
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
        {/* Filtros */}
        <View style={styles.filtersContainer}>
          <Text style={styles.sectionTitle}>Filtros de Búsqueda</Text>

          <CampoTexto
            etiqueta="Buscar por descripción, cultivo o zona"
            marcador="Escribe para buscar..."
            valor={filters.buscar}
            alCambiar={(text) => handleFilterChange("buscar", text)}
          />

          <View style={styles.filterRow}>
            <View style={styles.filterHalf}>
              <CampoTexto
                etiqueta="Fecha desde"
                marcador="YYYY-MM-DD"
                valor={filters.fecha_desde}
                alCambiar={(text) => handleFilterChange("fecha_desde", text)}
              />
            </View>
            <View style={styles.filterHalf}>
              <CampoTexto
                etiqueta="Fecha hasta"
                marcador="YYYY-MM-DD"
                valor={filters.fecha_hasta}
                alCambiar={(text) => handleFilterChange("fecha_hasta", text)}
              />
            </View>
          </View>

          <View style={styles.filterActions}>
            <Boton text="Buscar" onClick={() => loadActividades()} />
            <Boton text="Limpiar" onClick={clearFilters} />
          </View>
        </View>

        {/* Lista de Actividades */}
        <View style={styles.actividadesContainer}>
          <Text style={styles.sectionTitle}>Actividades ({actividades.length})</Text>

          {loading ? (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color="#22c55e" />
              <Text style={styles.loadingText}>Cargando actividades...</Text>
            </View>
          ) : error ? (
            <Text style={styles.errorText}>{error}</Text>
          ) : actividades.length === 0 ? (
            <Text style={styles.emptyText}>No se encontraron actividades</Text>
          ) : (
            <FlatList
              data={actividades}
              renderItem={renderActividadItem}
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
    paddingVertical: 16,
    paddingTop: 50,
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
  filtersContainer: {
    backgroundColor: "#ffffff",
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  filterRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  filterHalf: {
    flex: 1,
    marginHorizontal: 4,
  },
  filterActions: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 16,
  },
  actividadesContainer: {
    flex: 1,
  },
  actividadCard: {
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
  actividadHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  actividadTitle: {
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
  statusCompleted: {
    backgroundColor: "#ef4444",
  },
  actividadDetails: {
    marginBottom: 12,
  },
  actividadInfo: {
    fontSize: 14,
    color: "#374151",
    marginBottom: 4,
  },
  actividadActions: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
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
    top: 50,
    left: 16,
    backgroundColor: "#f3f4f6",
    padding: 10,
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
    color: "#374151",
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

export default ActividadesPage;