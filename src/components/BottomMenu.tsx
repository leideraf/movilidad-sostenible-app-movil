import React, { useRef, useState } from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  Animated,
  StyleSheet,
  Dimensions,
  NativeSyntheticEvent,
  NativeScrollEvent,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const { width } = Dimensions.get("window");

// ✅ Íconos del menú
const menuItems = [
  { name: "Home", icon: require("../../assets/icons/home.png"), route: "Home" },
  { name: "Iniciar ruta", icon: require("../../assets/icons/iniciar-ruta.png"), route: "IniciarRuta" },
  { name: "Rutas", icon: require("../../assets/icons/rutas.png"), route: "Rutas" },
  { name: "Puntos", icon: require("../../assets/icons/puntos.png"), route: "Puntos" },
  { name: "Dashboard", icon: require("../../assets/icons/dashboard.png"), route: "Dashboard" },
  { name: "Emisión CO₂", icon: require("../../assets/icons/icono-co2.png"), route: "EmisionCo2" },
];

export default function BottomMenuScrollable() {
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();
  const scrollX = useRef(new Animated.Value(0)).current;
  const [activeRoute, setActiveRoute] = useState("Home");

  const indicatorWidth = (width - 32) / menuItems.length; // ✅ Calculado correctamente
  const translateX = scrollX.interpolate({
    inputRange: [0, width * 0.5], // ✅ Rango más pequeño = mayor movimiento visual
    outputRange: [0, indicatorWidth * 14], // ✅ Se mueve el doble
    extrapolate: "clamp",
  });

  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const xOffset = event.nativeEvent.contentOffset.x;
    scrollX.setValue(xOffset);
  };

  const handlePress = (route: string) => {
    setActiveRoute(route);
    navigation.navigate(route as never);
  };

  return (
    <View
      style={[
        styles.container,
        { paddingBottom: insets.bottom > 0 ? insets.bottom - 8 : 5 },
      ]}
    >
      {/* 🔹 Barra superior de desplazamiento - Compacta */}
      <View style={styles.indicatorContainer}>
        <Animated.View
          style={[styles.indicator, { transform: [{ translateX }] }]}
        />
      </View>

      {/* 🔹 Scroll horizontal del menú */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContainer}
        scrollEventThrottle={16}
        onScroll={handleScroll}
        removeClippedSubviews={false}
        bounces={true}
        decelerationRate="fast"
      >
        {menuItems.map((item, index) => {
          const isActive = item.route === activeRoute;

          return (
            <TouchableOpacity
              key={index}
              style={styles.tabButton}
              activeOpacity={0.9}
              onPress={() => handlePress(item.route)}
            >
              <View style={styles.iconContainer}>
                {/* 🔵 Círculo de fondo - Más pequeño */}
                {isActive && <View style={styles.activeCircleBackground} />}
                
                {/* Icono */}
                <Image
                  source={item.icon}
                  style={[
                    styles.icon,
                    {
                      tintColor: isActive ? "#ffffff" : "#f0f0f0",
                      opacity: isActive ? 1 : 0.8,
                    },
                  ]}
                />
              </View>
              
              {/* Label - Más cerca del icono */}
              <Text
                style={[
                  styles.label,
                  { color: isActive ? "#fff" : "#e5e5e5" },
                ]}
                numberOfLines={1}
              >
                {item.name}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#44A449",
    borderTopLeftRadius: 22,
    borderTopRightRadius: 22,
    position: "absolute",
    bottom: 0,
    width: "100%",
    elevation: 15,
    paddingTop: 4, // ✅ Reducido de 8 a 4
    overflow: "hidden",
  },
  indicatorContainer: {
    height: 4, // ✅ Aumentado de 2 a 4 (más visible)
    backgroundColor: "rgba(255,255,255,0.2)", // ✅ Más opaco (de 0.15 a 0.2)
    marginHorizontal: 16,
    borderRadius: 2,
    marginBottom: 4,
    overflow: "hidden",
  },
  indicator: {
    height: 4, // ✅ Aumentado de 2 a 4
    width: (width - 32) / menuItems.length,
    backgroundColor: "#fff",
    borderRadius: 2,
  },
  scrollContainer: {
    alignItems: "center",
    paddingHorizontal: 4, // ✅ Reducido de 8 a 4
    paddingVertical: 2, // ✅ Reducido de 4 a 2
  },
  tabButton: {
    justifyContent: "center",
    alignItems: "center",
    marginHorizontal: 8, // ✅ Reducido de 12 a 8
    paddingHorizontal: 4, // ✅ Reducido de 8 a 4
  },
  iconContainer: {
    width: 44, // ✅ Reducido de 56 a 44
    height: 44, // ✅ Reducido de 56 a 44
    borderRadius: 22, // ✅ Ajustado a 44/2
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
  },
  activeCircleBackground: {
    position: "absolute",
    width: 44, // ✅ Reducido de 56 a 44
    height: 44, // ✅ Reducido de 56 a 44
    borderRadius: 22, // ✅ Ajustado a 44/2
    backgroundColor: "rgba(255, 255, 255, 0.3)",
  },
  icon: {
    width: 24, // ✅ Aumentado de 22 a 24 (+9%)
    height: 24, // ✅ Aumentado de 22 a 24 (+9%)
    resizeMode: "contain",
    zIndex: 1,
  },
  label: {
    fontSize: 9, // ✅ Reducido de 10 a 9
    fontWeight: "600",
    marginTop: 1, // ✅ Reducido de 4 a 1
    maxWidth: 50, // ✅ Reducido de 60 a 50
    textAlign: "center",
  },
});











