import React from "react";
import { View, Text, FlatList, StyleSheet } from "react-native";

interface Ruta {
  id: number; // 👈 agregado para corregir el error
  fecha: string;
  hora: string;
  tiempo: number;
  distancia: number;
  transporte: number | string;
}

interface RutasTableProps {
  rutas: Ruta[];
}

export default function RutasTable({ rutas }: RutasTableProps) {
  return (
    <View style={styles.tableContainer}>
      <View style={styles.headerRow}>
        {["Fecha", "Hora", "Tiempo", "Distancia", "Transporte"].map((h) => (
          <Text key={h} style={styles.headerCell}>
            {h}
          </Text>
        ))}
      </View>

      <FlatList
        data={rutas}
        keyExtractor={(item) => item.id.toString()} // ✅ ahora TypeScript reconoce "id"
        renderItem={({ item }) => (
          <View style={styles.row}>
            <Text style={styles.cell}>{item.fecha}</Text>
            <Text style={styles.cell}>{item.hora}</Text>
            <Text style={styles.cell}>{item.tiempo} min</Text>
            <Text style={styles.cell}>{item.distancia.toFixed(2)} km</Text>
            <Text style={styles.cell}>{item.transporte}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  tableContainer: {
    backgroundColor: "#A7F3D0",
    borderRadius: 12,
    marginHorizontal: 8,
    padding: 6,
  },
  headerRow: {
    flexDirection: "row",
    backgroundColor: "#10b981",
    paddingVertical: 8,
    borderRadius: 8,
  },
  headerCell: {
    flex: 1,
    textAlign: "center",
    fontWeight: "bold",
    color: "#fff",
    fontSize: 13,
  },
  row: {
    flexDirection: "row",
    backgroundColor: "#fff",
    marginTop: 4,
    borderRadius: 6,
    paddingVertical: 6,
  },
  cell: {
    flex: 1,
    textAlign: "center",
    color: "#00324D",
    fontSize: 12,
  },
});


