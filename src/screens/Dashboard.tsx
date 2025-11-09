import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from "react-native";
import PageHeader from "../components/PageHeader";
import DatosTotales from "../components/Dashboard/DatosTotales";

export default function DashboardScreen() {
  const [tipoSeleccionado, setTipoSeleccionado] = useState<
    "distancia" | "tiempo" | "co2" | "puntos"
  >("distancia");

  const opciones = [
    { key: "distancia", label: "Distancia" },
    { key: "tiempo", label: "Tiempo" },
    { key: "co2", label: "CO₂ Ahorrado" },
    { key: "puntos", label: "Puntos" },
  ];

  return (
    <ScrollView style={styles.container}>
      {/* 🟢 Encabezado */}
      <PageHeader
        title="Dashboard"
        phrase="Visualiza tu impacto, impulsa la movilidad sostenible"
      />

      {/* 🔘 Menú de selección (C1) */}
      <View style={styles.menuContainer}>
        {opciones.map((item) => (
          <TouchableOpacity
            key={item.key}
            style={[
              styles.menuItem,
              tipoSeleccionado === item.key && styles.menuItemActivo,
            ]}
            onPress={() =>
              setTipoSeleccionado(item.key as "distancia" | "tiempo" | "co2" | "puntos")
            }
          >
            <Text
              style={[
                styles.menuText,
                tipoSeleccionado === item.key && styles.menuTextActivo,
              ]}
            >
              {item.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* 📊 Datos Totales (C2) */}
      <View style={styles.sectionContainer}>
        <DatosTotales tipo={tipoSeleccionado} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#E8F5E9", // Verde suave de fondo
  },
  menuContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    backgroundColor: "#FFFFFF",
    marginHorizontal: 16,
    marginTop: 16,
    borderRadius: 16,
    paddingVertical: 8,
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  menuItem: {
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderRadius: 12,
  },
  menuItemActivo: {
    backgroundColor: "#44A449",
  },
  menuText: {
    color: "#333",
    fontSize: 13,
    fontWeight: "600",
  },
  menuTextActivo: {
    color: "#FFF",
  },
  sectionContainer: {
    marginTop: 16,
    marginBottom: 24,
  },
});




