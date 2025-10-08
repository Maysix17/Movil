import React, { useState, useRef } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  StyleSheet,
  Dimensions,
  Animated,
  Modal,
  Alert,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import type { RootStackParamList } from "../../types/Navegacion.types";

// Importar iconos - usando react-native-vector-icons o expo/vector-icons
// Por ahora usaré texto como placeholder, pero deberías instalar las librerías de iconos

const { width } = Dimensions.get("window");

interface MenuOProps {
  isOpen: boolean;
  onClose: () => void;
}

const MenuO: React.FC<MenuOProps> = ({ isOpen, onClose }) => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [isCultivosSubmenuOpen, setIsCultivosSubmenuOpen] = useState(false);
  const slideAnim = useRef(new Animated.Value(-width * 0.7)).current;

  React.useEffect(() => {
    Animated.timing(slideAnim, {
      toValue: isOpen ? 0 : -width * 0.7,
      duration: 300,
      useNativeDriver: true,
    }).start();
  }, [isOpen, slideAnim]);

  const mainModules = [
    { nombre: "Inicio" },
    { nombre: "IOT" },
    { nombre: "Cultivos" },
    { nombre: "Inventario" },
    { nombre: "Usuarios" },
  ];

  const getIcon = (label: string) => {
    // Usar símbolos simples como iconos
    switch (label) {
      case "Inicio":
        return "";
      case "IOT":
        return "";
      case "Cultivos":
        return "";
      case "Inventario":
        return "";
      case "Usuarios":
        return "";
      default:
        return "";
    }
  };

  const getRoute = (label: string) => {
    switch (label) {
      case "Inicio":
        return "Dashboard";
      case "IOT":
        return "IOT";
      case "Cultivos":
        return "Cultivos";
      case "Actividades":
        return "Actividades";
      case "Inventario":
        return "Inventario";
      default:
        return "Dashboard";
    }
  };

  // Simular permisos - reemplaza con tu lógica real
  const permissions = [
    { modulo: "Inicio", accion: "ver" },
    { modulo: "IOT", accion: "ver" },
    { modulo: "Cultivos", accion: "ver" },
    { modulo: "Inventario", accion: "ver" },
    { modulo: "Usuarios", accion: "ver" },
  ];

  const filteredModules = mainModules.filter(
    (module) =>
      permissions.some(
        (perm) => perm.modulo === module.nombre && perm.accion === "ver"
      ) || module.nombre === "Usuarios"
  );

  const priorityOrder = ["Inicio", "IOT", "Cultivos", "Inventario", "Usuarios"];
  const sortedFilteredModules = [...filteredModules].sort((a, b) => {
    const aIndex = priorityOrder.indexOf(a.nombre);
    const bIndex = priorityOrder.indexOf(b.nombre);
    return aIndex - bIndex;
  });

  const handleNavigation = (route: string) => {
    // Navegar a las rutas reales de la app móvil
    if (route === "Cultivos") {
      navigation.navigate("Cultivos");
    } else if (route === "Actividades") {
      navigation.navigate("Actividades");
    } else if (route === "Inventario") {
      navigation.navigate("Inventario");
    } else if (route === "IOT") {
      navigation.navigate("IOT");
    } else {
      navigation.navigate("Dashboard");
    }
    onClose();
  };

  const handleUserProfile = () => {
    Alert.alert("Perfil", "Abrir modal de perfil de usuario");
    onClose();
  };

  return (
    <Modal visible={isOpen} transparent animationType="none">
      <View style={styles.overlay}>
        <TouchableOpacity style={styles.overlayTouchable} onPress={onClose} />

        <Animated.View
          style={[
            styles.menuContainer,
            { transform: [{ translateX: slideAnim }] },
            isOpen && styles.menuFullScreen,
          ]}
        >
          {/* Logo principal */}
          <View style={styles.logoContainer}>
            <Image
              source={require("../../assets/AgroTic.png")}
              style={styles.logo}
              resizeMode="contain"
            />
          </View>

          {/* Botones del menú */}
          <View style={styles.menuItems}>
            {sortedFilteredModules.map((module) => {
              const icon = getIcon(module.nombre);
              const label =
                module.nombre === "Usuarios" ? "Perfil" : module.nombre;

              const onPressHandler =
                module.nombre === "Usuarios"
                  ? handleUserProfile
                  : module.nombre === "Cultivos"
                  ? () => setIsCultivosSubmenuOpen(!isCultivosSubmenuOpen)
                  : () => {
                      handleNavigation(getRoute(module.nombre));
                      setIsCultivosSubmenuOpen(false);
                    };

              if (module.nombre === "Cultivos") {
                return (
                  <View key={module.nombre}>
                    <TouchableOpacity style={styles.menuButton} onPress={onPressHandler}>
                      <Text style={styles.menuIcon}>{icon}</Text>
                      <Text style={styles.menuText}>{label}</Text>
                    </TouchableOpacity>

                    {isCultivosSubmenuOpen && (
                      <View style={styles.submenuContainer}>
                        <TouchableOpacity
                          style={styles.submenuButton}
                          onPress={() => {
                            handleNavigation("Cultivos");
                            setIsCultivosSubmenuOpen(false);
                          }}
                        >
                          <Text style={styles.submenuText}>Gestionar Cultivos</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                          style={styles.submenuButton}
                          onPress={() => {
                            handleNavigation("Actividades");
                            setIsCultivosSubmenuOpen(false);
                          }}
                        >
                          <Text style={styles.submenuText}>Gestionar Actividades</Text>
                        </TouchableOpacity>
                      </View>
                    )}
                  </View>
                );
              }

              return (
                <TouchableOpacity
                  key={module.nombre}
                  style={styles.menuButton}
                  onPress={onPressHandler}
                >
                  <Text style={styles.menuIcon}>{icon}</Text>
                  <Text style={styles.menuText}>{label}</Text>
                </TouchableOpacity>
              );

              return (
                <TouchableOpacity
                  key={module.nombre}
                  style={styles.menuButton}
                  onPress={onPressHandler}
                >
                  <Text style={styles.menuIcon}>{icon}</Text>
                  <Text style={styles.menuText}>{label}</Text>
                </TouchableOpacity>
              );
            })}
          </View>

          {/* Logo secundario */}
          <View style={styles.secondaryLogoContainer}>
            <Image
              source={require("../../assets/logoSena.png")}
              style={styles.secondaryLogo}
              resizeMode="contain"
            />
          </View>
        </Animated.View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    flexDirection: "row",
  },
  overlayTouchable: {
    flex: 1,
  },
  menuContainer: {
    width: width * 0.7,
    backgroundColor: "#f9fafb", // Similar to bg-gray-50
    padding: 16,
    justifyContent: "flex-start", // Changed from space-between to flex-start
    borderTopRightRadius: 24,
    borderBottomRightRadius: 24,
    shadowColor: "#000",
    shadowOffset: { width: 2, height: 0 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 10,
  },
  menuFullScreen: {
    position: "absolute",
    top: 0,
    left: 0,
    height: "100%", // Cover full screen height
    width: width * 0.7, // Keep the same width
  },
  submenuContainer: {
    marginLeft: 16,
    marginTop: 8,
  },
  submenuButton: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    marginVertical: 2,
    borderRadius: 6,
    backgroundColor: "#ffffff",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 1,
  },
  submenuText: {
    fontSize: 14,
    color: "#6b7280",
  },
  closeButton: {
    position: "absolute",
    top: 16,
    right: 16,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#e5e7eb",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 10,
  },
  closeButtonText: {
    fontSize: 16,
    color: "#374151",
    fontWeight: "bold",
  },
  logoContainer: {
    alignItems: "center",
    marginBottom: 32,
  },
  logo: {
    width: 150,
    height: 100,
  },
  menuItems: {
    flex: 1,
  },
  menuButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 16,
    marginVertical: 4,
    borderRadius: 8,
    backgroundColor: "#ffffff",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  menuIcon: {
    fontSize: 20,
    marginRight: 12,
  },
  menuText: {
    fontSize: 16,
    color: "#374151",
    fontWeight: "500",
  },
  secondaryLogoContainer: {
    alignItems: "center",
    marginTop: 24,
  },
  secondaryLogo: {
    width: 100,
    height: 75,
  },
});

export default MenuO;