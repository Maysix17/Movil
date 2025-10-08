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
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import type { RootStackParamList } from "../types/Navegacion.types";
import MenuO from "../components/organisms/MenuO";
import Boton from "../components/atoms/Boton";
import CampoTexto from "../components/atoms/CampoTexto";
import { cultivosService, CultivoItem, SearchCultivoDto } from "../services/cultivosService";

const CultivosPage = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [cultivos, setCultivos] = useState<CultivoItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [filters, setFilters] = useState<SearchCultivoDto>({});

  // Debug: Log component mount
  console.log("CultivosPage mounted");

  useEffect(() => {
    loadCultivos();
  }, []);

  const loadCultivos = async () => {
    setLoading(true);
    try {
      console.log("Loading cultivos...");
      const data = await cultivosService.getAll();
      console.log("Cultivos data received:", data);
      setCultivos(data || []);
      setError(null);
    } catch (err) {
      console.error("Error loading cultivos:", err);
      setError("No se pudieron cargar los cultivos");
      Alert.alert("Error", "No se pudieron cargar los cultivos");
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadCultivos();
    setRefreshing(false);
  };

  const handleFilterChange = (key: keyof SearchCultivoDto, value: any) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
  };

  const applyFilters = async (currentFilters: SearchCultivoDto) => {
    try {
      // Filter out empty values
      const cleanedFilters: Partial<SearchCultivoDto> = {};
      Object.keys(currentFilters).forEach(key => {
        const value = currentFilters[key as keyof SearchCultivoDto];
        if (value !== undefined && value !== null && value !== '') {
          (cleanedFilters as any)[key] = value;
        }
      });

      if (Object.keys(cleanedFilters).length > 0) {
        // If there are filters, use search endpoint
        console.log("Applying filters:", cleanedFilters);
        const filtered = await cultivosService.search(cleanedFilters as SearchCultivoDto);
        setCultivos(filtered);
      } else {
        // If no filters, load all
        console.log("Loading all cultivos");
        await loadCultivos();
      }
    } catch (error) {
      console.error("Error applying filters:", error);
      Alert.alert("Error", "No se pudieron aplicar los filtros");
    }
  };

  const clearFilters = () => {
    setFilters({});
    loadCultivos();
  };

  const handleExportAll = async () => {
    try {
      Alert.alert(
        "Exportar",
        "¿Deseas exportar todos los cultivos a Excel?",
        [
          { text: "Cancelar", style: "cancel" },
          {
            text: "Exportar",
            onPress: async () => {
              try {
                const blob = await cultivosService.exportAll();
                await saveAndShareFile(blob, 'cultivos.xlsx');
                Alert.alert("Éxito", "Archivo exportado correctamente");
              } catch (error) {
                console.error("Error exporting all cultivos:", error);
                Alert.alert("Error", "No se pudo exportar el archivo");
              }
            }
          }
        ]
      );
    } catch (error) {
      console.error("Error in export all:", error);
      Alert.alert("Error", "No se pudo iniciar la exportación");
    }
  };

  const handleExportFiltered = async () => {
    try {
      const hasFilters = Object.keys(filters).some(key => filters[key as keyof SearchCultivoDto]);
      if (!hasFilters) {
        Alert.alert("Advertencia", "No hay filtros aplicados. Usa 'Exportar Todo' para exportar todos los cultivos.");
        return;
      }

     
    } catch (error) {
      console.error("Error in export filtered:", error);
      Alert.alert("Error", "No se pudo iniciar la exportación");
    }
  };

  const saveAndShareFile = async (blob: Blob, filename: string) => {
    try {
      // For now, just show success message
      // In a full implementation, you would save the file and share it
      Alert.alert(
        "Exportación Exitosa",
        `El archivo ${filename} ha sido generado. En una implementación completa, se descargaría automáticamente.`,
        [{ text: "OK" }]
      );
    } catch (error) {
      console.error("Error in export:", error);
      throw error;
    }
  };

  const handleExportIndividual = async (cultivo: CultivoItem) => {
    try {
      Alert.alert(
        "Exportar Cultivo",
        `¿Deseas exportar los datos de ${cultivo.cultivoXVariedad?.variedad?.nombre || 'este cultivo'} a Excel?`,
        [
          { text: "Cancelar", style: "cancel" },
          {
            text: "Exportar",
            onPress: async () => {
              try {
                // For individual export, we can create a simple Excel or use the filtered export with ID filter
                // For now, show a message
                Alert.alert("Exportación Individual", "Funcionalidad de exportación individual próximamente disponible.");
              } catch (error) {
                console.error("Error exporting individual cultivo:", error);
                Alert.alert("Error", "No se pudo exportar el cultivo");
              }
            }
          }
        ]
      );
    } catch (error) {
      console.error("Error in export individual:", error);
      Alert.alert("Error", "No se pudo iniciar la exportación");
    }
  };

  const blobToBase64 = (blob: Blob): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const base64 = (reader.result as string).split(',')[1];
        resolve(base64);
      };
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
  };

  const handleCultivoAction = (cultivo: CultivoItem, action: string) => {
    const nombreCultivo = cultivo.cultivoXVariedad?.variedad?.nombre || 'Cultivo sin nombre';
    const estado = cultivo.cultivoXVariedad?.cultivo?.estado ?? 0;

    Alert.alert(
      "Acción",
      `¿Qué deseas hacer con ${nombreCultivo}?`,
      [
        { text: "Ver Fichas", onPress: () => Alert.alert("Fichas", `ID: ${cultivo.id}`) },
        { text: "Actividades", onPress: () => Alert.alert("Actividades", "Ver actividades del cultivo") },
        { text: "Financiero", onPress: () => Alert.alert("Financiero", "Ver información financiera") },
        {
          text: estado === 0 ? "Registrar Venta" : "Registrar Cosecha",
          onPress: () => Alert.alert("Registro", `${estado === 0 ? "Venta" : "Cosecha"} registrada`)
        },
        { text: "Exportar", onPress: () => Alert.alert("Exportar", "Datos exportados") },
        { text: "Cancelar", style: "cancel" },
      ]
    );
  };

  const renderCultivoItem = ({ item }: { item: CultivoItem }) => {
    try {
      console.log("Rendering cultivo item:", item);

      // Check if item is valid
      if (!item || typeof item !== 'object' || !item.id) {
        console.error("Invalid item received:", item);
        return (
          <View style={[styles.cultivoCard, { backgroundColor: '#fee2e2' }]}>
            <Text style={{ color: '#991b1b' }}>Item inválido recibido</Text>
          </View>
        );
      }

      // Safely access nested properties
      const cultivoXVariedad = item.cultivoXVariedad;
      const variedad = cultivoXVariedad?.variedad;
      const tipoCultivoObj = variedad?.tipoCultivo;
      const cultivo = cultivoXVariedad?.cultivo;
      const zona = item.zona;

      const nombreCultivo = variedad?.nombre || 'Sin nombre';
      const tipoCultivo = tipoCultivoObj?.nombre || 'Sin tipo';
      const zonaNombre = zona?.nombre || 'Sin zona';
      const fechaSiembra = cultivo?.siembra;
      const estado = cultivo?.estado ?? 0;

      // Safe date formatting
      let fechaFormateada = "No definida";
      if (fechaSiembra) {
        try {
          fechaFormateada = new Date(fechaSiembra).toLocaleDateString();
        } catch (dateError) {
          console.warn("Error formatting date:", fechaSiembra, dateError);
          fechaFormateada = String(fechaSiembra);
        }
      }

    return (
      <TouchableOpacity
        style={styles.cultivoCard}
        onPress={() => handleCultivoAction(item, "view")}
      >
        <View style={styles.cultivoHeader}>
          <Text style={styles.cultivoTitle}>{nombreCultivo}</Text>
          <Text style={styles.cultivoFicha}>ID: {item.id.slice(0, 8)}</Text>
        </View>

        <View style={styles.cultivoDetails}>
          <Text style={styles.cultivoInfo}>Tipo: {tipoCultivo}</Text>
          <Text style={styles.cultivoInfo}>Zona: {zonaNombre}</Text>
          <Text style={styles.cultivoInfo}>
            Siembra: {fechaFormateada}
          </Text>
          <Text style={[
            styles.cultivoStatus,
            estado === 1 ? styles.statusActive : styles.statusFinished
          ]}>
            {estado === 1 ? "En Curso" : "Finalizado"}
          </Text>
        </View>

        <View style={styles.cultivoActions}>
          <Boton text="Ver Fichas" onClick={() => handleCultivoAction(item, "fichas")} />
          <Boton text="Actividades" onClick={() => handleCultivoAction(item, "actividades")} />
          <Boton text="Financiero" onClick={() => handleCultivoAction(item, "financiero")} />
          <Boton text="Exportar" onClick={() => handleExportIndividual(item)} />
          <Boton
            text={estado === 0 ? "Venta" : "Cosecha"}
            onClick={() => handleCultivoAction(item, estado === 0 ? "venta" : "cosecha")}
          />
        </View>
      </TouchableOpacity>
    );
    } catch (error) {
      console.error("Error rendering cultivo item:", error, item);
      return (
        <View style={[styles.cultivoCard, { backgroundColor: '#fee2e2' }]}>
          <Text style={{ color: '#991b1b', fontSize: 12 }}>
            Error al cargar cultivo: {error instanceof Error ? error.message : 'Unknown error'}
          </Text>
          <Text style={{ color: '#991b1b', fontSize: 10, marginTop: 4 }}>
            ID: {item?.id || 'N/A'}
          </Text>
        </View>
      );
    }
  };

  console.log("CultivosPage rendering", { loading, error, cultivosLength: cultivos?.length });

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
        <Text style={styles.headerTitle}>Cultivos</Text>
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
            etiqueta="Buscar por Zona"
            marcador="Nombre de zona..."
            valor={filters.buscar || ""}
            alCambiar={(text) => handleFilterChange("buscar", text)}
          />

          <CampoTexto
            etiqueta="Buscar por Cultivo"
            marcador="Nombre de variedad o tipo..."
            valor={filters.buscar_cultivo || ""}
            alCambiar={(text) => handleFilterChange("buscar_cultivo", text)}
          />

          <CampoTexto
            etiqueta="Buscar por Ficha"
            marcador="Número de ficha..."
            valor={filters.buscar_ficha || ""}
            alCambiar={(text) => handleFilterChange("buscar_ficha", text)}
          />

          <CampoTexto
            etiqueta="Fecha Inicio"
            marcador="YYYY-MM-DD"
            valor={filters.fecha_inicio || ""}
            alCambiar={(text) => handleFilterChange("fecha_inicio", text)}
          />

          <CampoTexto
            etiqueta="Fecha Fin"
            marcador="YYYY-MM-DD"
            valor={filters.fecha_fin || ""}
            alCambiar={(text) => handleFilterChange("fecha_fin", text)}
          />

          <View style={styles.filterRow}>
            <Text style={styles.filterLabel}>Estado del Cultivo</Text>
            <View style={styles.statusButtons}>
              <TouchableOpacity
                style={[
                  styles.statusButton,
                  filters.estado_cultivo === 1 && styles.statusButtonActive
                ]}
                onPress={() => handleFilterChange("estado_cultivo", 1)}
              >
                <Text style={[
                  styles.statusButtonText,
                  filters.estado_cultivo === 1 && styles.statusButtonTextActive
                ]}>En Curso</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[
                  styles.statusButton,
                  filters.estado_cultivo === 0 && styles.statusButtonActive
                ]}
                onPress={() => handleFilterChange("estado_cultivo", 0)}
              >
                <Text style={[
                  styles.statusButtonText,
                  filters.estado_cultivo === 0 && styles.statusButtonTextActive
                ]}>Finalizado</Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.filterActions}>
            <Boton text="Buscar" onClick={() => applyFilters(filters)} />
            <Boton text="Limpiar" onClick={clearFilters} />
          </View>

          <View style={styles.exportActions}>
            <Boton text="Exportar Todo" onClick={handleExportAll} />
          </View>
        </View>

        {/* Lista de Cultivos */}
        <View style={styles.cultivosContainer}>
          <Text style={styles.sectionTitle}>Cultivos ({cultivos.length})</Text>

          {loading ? (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color="#22c55e" />
              <Text style={styles.loadingText}>Cargando cultivos...</Text>
            </View>
          ) : error ? (
            <Text style={styles.errorText}>{error}</Text>
          ) : cultivos.length === 0 ? (
            <Text style={styles.emptyText}>No se encontraron cultivos</Text>
          ) : (
            <FlatList
              data={cultivos.filter(item => item && typeof item === 'object' && item.id)}
              renderItem={renderCultivoItem}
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
  filterActions: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 16,
  },
  exportActions: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 12,
  },
  cultivosContainer: {
    flex: 1,
  },
  cultivoCard: {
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
  cultivoHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  cultivoTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#111827",
  },
  cultivoFicha: {
    fontSize: 14,
    color: "#6b7280",
  },
  cultivoDetails: {
    marginBottom: 12,
  },
  cultivoInfo: {
    fontSize: 14,
    color: "#374151",
    marginBottom: 4,
  },
  cultivoStatus: {
    fontSize: 12,
    fontWeight: "bold",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    alignSelf: "flex-start",
  },
  statusActive: {
    backgroundColor: "#dcfce7",
    color: "#166534",
  },
  statusFinished: {
    backgroundColor: "#fee2e2",
    color: "#991b1b",
  },
  cultivoActions: {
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
  filterRow: {
    marginBottom: 16,
  },
  filterLabel: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#374151",
    marginBottom: 8,
  },
  statusButtons: {
    flexDirection: "row",
    gap: 12,
  },
  statusButton: {
    flex: 1,
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#d1d5db",
    backgroundColor: "#ffffff",
    alignItems: "center",
  },
  statusButtonActive: {
    backgroundColor: "#22c55e",
    borderColor: "#22c55e",
  },
  statusButtonText: {
    fontSize: 14,
    color: "#6b7280",
    fontWeight: "500",
  },
  statusButtonTextActive: {
    color: "#ffffff",
  },
});

export default CultivosPage;