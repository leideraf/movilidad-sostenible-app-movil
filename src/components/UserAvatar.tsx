// src/components/UserAvatar.tsx
import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Modal,
  Pressable,
  Animated,
  Alert,
  ActivityIndicator,
} from "react-native";
import { useAuth } from "../context/AuthContext";

interface UserAvatarProps {
  userName?: string;
  onProfile?: () => void;
}

export default function UserAvatar({
  userName = "Usuario",
  onProfile,
}: UserAvatarProps) {
  const [modalVisible, setModalVisible] = useState(false);
  const [fadeAnim] = useState(new Animated.Value(0));
  const [loggingOut, setLoggingOut] = useState(false);
  const { logout } = useAuth();

  const initial = userName.charAt(0).toUpperCase();

  // 🔹 Animación para abrir menú
  const openMenu = () => {
    setModalVisible(true);
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 150,
      useNativeDriver: true,
    }).start();
  };

  // 🔹 Animación para cerrar menú
  const closeMenu = () => {
    Animated.timing(fadeAnim, {
      toValue: 0,
      duration: 120,
      useNativeDriver: true,
    }).start(() => setModalVisible(false));
  };

  // 🚪 Cerrar sesión
  const handleLogout = async () => {
    Alert.alert(
      "Cerrar sesión",
      "¿Estás seguro de que deseas cerrar sesión?",
      [
        { text: "Cancelar", style: "cancel" },
        {
          text: "Cerrar sesión",
          style: "destructive",
          onPress: async () => {
            try {
              setLoggingOut(true);
              closeMenu();
              await logout(); // 🔥 Tu AuthContext ya limpia todo
              setLoggingOut(false);
            } catch (e) {
              console.error("❌ Error al cerrar sesión:", e);
              setLoggingOut(false);
            }
          },
        },
      ]
    );
  };

  return (
    <View>
      <TouchableOpacity
        style={styles.avatarCircle}
        activeOpacity={0.8}
        onPress={openMenu}
        disabled={loggingOut}
      >
        {loggingOut ? (
          <ActivityIndicator size="small" color="#fff" />
        ) : (
          <Text style={styles.initial}>{initial}</Text>
        )}
      </TouchableOpacity>

      {/* 🔹 Menú emergente */}
      <Modal
        visible={modalVisible}
        transparent
        animationType="none"
        onRequestClose={closeMenu}
      >
        <Pressable style={styles.overlay} onPress={closeMenu}>
          <Animated.View
            style={[
              styles.menuContainer,
              {
                opacity: fadeAnim,
                transform: [
                  {
                    translateY: fadeAnim.interpolate({
                      inputRange: [0, 1],
                      outputRange: [-10, 0],
                    }),
                  },
                ],
              },
            ]}
          >
            <Text style={styles.menuTitle}>Opciones</Text>

            <TouchableOpacity
              style={styles.menuItem}
              onPress={() => {
                closeMenu();
                onProfile && onProfile();
              }}
            >
              <Text style={styles.menuText}>⚙️ Configurar perfil</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.menuItem} onPress={handleLogout}>
              <Text style={[styles.menuText, { color: "red" }]}>
                🚪 Cerrar sesión
              </Text>
            </TouchableOpacity>
          </Animated.View>
        </Pressable>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  avatarCircle: {
    width: 35,
    height: 35,
    borderRadius: 20,
    backgroundColor: "#0E8C3F",
    justifyContent: "center",
    alignItems: "center",
  },
  initial: { color: "#fff", fontWeight: "700", fontSize: 16 },
  overlay: { flex: 1, backgroundColor: "transparent" },
  menuContainer: {
    position: "absolute",
    top: 70,
    right: 15,
    backgroundColor: "#fff",
    borderRadius: 14,
    paddingVertical: 10,
    paddingHorizontal: 16,
    elevation: 8,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 6,
    minWidth: 180,
  },
  menuTitle: {
    fontSize: 15,
    fontWeight: "700",
    marginBottom: 6,
    color: "#0E8C3F",
  },
  menuItem: { paddingVertical: 8 },
  menuText: { fontSize: 14, color: "#333", fontWeight: "500" },
});


