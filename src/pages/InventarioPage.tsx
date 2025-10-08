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
  ActivityIndicator,
} from "react-native";
import MenuO from "../components/organisms/MenuO";
import Boton from "../components/atoms/Boton";
import CampoTexto from "../components/atoms/CampoTexto";
import { inventarioService, InventarioItem } from "../services/inventarioService";

const InventarioPage = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [inventario, setInventario] = useState<InventarioItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchInventario = async () => {
      try {
        console.log("Loading inventario...");
        setLoading(true);
        const data = await inventarioService.getAll();
        console.log("Inventario data received:", data);
        setInventario(data || []);
        setError(null);
      } catch (err) {
        console.error("Error fetching inventory:", err);
        setError("Error al cargar el inventario");
      } finally {
        setLoading(false);
      }
    };

    fetchInventario();
  }, []);

  const filteredInventario = inventario.filter(item =>
    item.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (item.categoria?.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ?? false)
  );

  const handleItemAction = (item: InventarioItem, action: string) => {
    Alert.alert(
      "Acción",
      `¿Qué deseas hacer con ${item.nombre}?`,
      [
        { text: "Ver Detalles", onPress: () => Alert.alert("Detalles", `Detalles de ${item.nombre}`) },
        { text: "Editar", onPress: () => Alert.alert("Editar", "Función de edición") },
        { text: "Eliminar", onPress: () => Alert.alert("Eliminar", "Función de eliminación"), style: "destructive" },
        { text: "Cancelar", style: "cancel" },
      ]
    );
  };

  const renderInventarioItem = ({ item }: { item: InventarioItem }) => (
    <TouchableOpacity
      style={styles.itemCard}
      onPress={() => handleItemAction(item, "view")}
    >
      <View style={styles.itemHeader}>
        <Text style={styles.itemName}>{item.nombre}</Text>
        <Text style={styles.itemCategory}>{item.categoria?.nombre || 'Sin categoría'}</Text>
      </View>

      <View style={styles.itemDetails}>
        <Text style={styles.itemInfo}>Stock: {item.stock} {item.categoria?.tipoUnidad?.simbolo || 'u'}</Text>
        <Text style={styles.itemInfo}>Ubicación: {item.bodega?.nombre || 'Sin bodega'}</Text>
      </View>

      <View style={styles.itemActions}>
        <Boton text="Ver" onClick={() => handleItemAction(item, "view")} />
        <Boton text="Editar" onClick={() => handleItemAction(item, "edit")} />
      </View>
    </TouchableOpacity>
  );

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
        <Text style={styles.headerTitle}>Inventario</Text>
        <View style={styles.headerRight} />
      </View>

      {/* Botón hamburguesa flotante */}
      <TouchableOpacity
        style={styles.floatingMenuButton}
        onPress={() => setIsMenuOpen(true)}
      >
        <Text style={styles.floatingMenuIcon}>☰</Text>
      </TouchableOpacity>

      <ScrollView style={styles.content}>
        {/* Buscador */}
        <View style={styles.searchContainer}>
          <CampoTexto
            etiqueta="Buscar productos"
            marcador="Nombre o categoría..."
            valor={searchTerm}
            alCambiar={setSearchTerm}
          />
        </View>

        {/* Lista de Inventario */}
        <View style={styles.inventarioContainer}>
          <Text style={styles.sectionTitle}>
            Productos ({filteredInventario.length})
          </Text>

          {loading ? (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color="#22c55e" />
              <Text style={styles.loadingText}>Cargando inventario...</Text>
            </View>
          ) : error ? (
            <Text style={styles.errorText}>{error}</Text>
          ) : filteredInventario.length === 0 ? (
            <Text style={styles.emptyText}>No se encontraron productos</Text>
          ) : (
            <FlatList
              data={filteredInventario}
              renderItem={renderInventarioItem}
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
  searchContainer: {
    marginBottom: 20,
  },
  inventarioContainer: {
    flex: 1,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#111827",
    marginBottom: 16,
  },
  itemCard: {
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
  itemHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  itemName: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#111827",
    flex: 1,
  },
  itemCategory: {
    fontSize: 14,
    color: "#6b7280",
    backgroundColor: "#f3f4f6",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  itemDetails: {
    marginBottom: 12,
  },
  itemInfo: {
    fontSize: 14,
    color: "#374151",
    marginBottom: 4,
  },
  itemActions: {
    flexDirection: "row",
    justifyContent: "space-between",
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
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: "#6b7280",
  },
  errorText: {
    textAlign: "center",
    fontSize: 16,
    color: "#ef4444",
    padding: 20,
  },
});

export default InventarioPage;