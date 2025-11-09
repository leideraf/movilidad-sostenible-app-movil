"use client";
import React from "react";
import { View, Text, StyleSheet } from "react-native";

interface Props {
  promedio: {
    diaria: number;
    semanal: number;
    mensual: number;
    por_ruta?: number; // 👈 nuevo campo opcional
  };
}

export default function CalculoCO2({ promedio }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>🌿 Emisión Promedio CO₂</Text>
      <View style={styles.row}>
        <View style={styles.card}>
          <Text style={styles.value}>{promedio.por_ruta?.toFixed(2) ?? 0} kg</Text>
          <Text style={styles.label}>Ruta</Text>
        </View>
        <View style={styles.card}>
          <Text style={styles.value}>{promedio.diaria?.toFixed(2)} kg</Text>
          <Text style={styles.label}>Día</Text>
        </View>
        <View style={styles.card}>
          <Text style={styles.value}>{promedio.semanal?.toFixed(2)} kg</Text>
          <Text style={styles.label}>Semana</Text>
        </View>
        <View style={styles.card}>
          <Text style={styles.value}>{promedio.mensual?.toFixed(2)} kg</Text>
          <Text style={styles.label}>Mes</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#EAF9EC",
    borderRadius: 15,
    padding: 15,
    marginTop: 20,
    marginBottom: 20,
  },
  title: {
    fontWeight: "bold",
    fontSize: 16,
    color: "#155E2E",
    textAlign: "center",
    marginBottom: 10,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    flexWrap: "wrap",
  },
  card: {
    width: "22%",
    backgroundColor: "#fff",
    borderRadius: 10,
    alignItems: "center",
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: "#CBEED0",
    marginVertical: 5,
  },
  value: { fontSize: 15, fontWeight: "bold", color: "#155E2E" },
  label: { color: "#4B9460", fontSize: 12 },
});

