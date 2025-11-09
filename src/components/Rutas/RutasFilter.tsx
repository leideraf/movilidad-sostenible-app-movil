import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import DateTimePicker from "@react-native-community/datetimepicker";

interface RutasFilterProps {
  fechaDesde: Date | null;
  fechaHasta: Date | null;
  setFechaDesde: (date: Date | null) => void;
  setFechaHasta: (date: Date | null) => void;
  onBuscar: () => void;
}

export default function RutasFilter({
  fechaDesde,
  fechaHasta,
  setFechaDesde,
  setFechaHasta,
  onBuscar,
}: RutasFilterProps) {
  const [showDesde, setShowDesde] = React.useState(false);
  const [showHasta, setShowHasta] = React.useState(false);

  return (
    <View style={styles.filterContainer}>
      <Text style={styles.label}>Mes ▼</Text>

      <TouchableOpacity style={styles.dateButton} onPress={() => setShowDesde(true)}>
        <Text>{fechaDesde ? fechaDesde.toLocaleDateString() : "Desde 📅"}</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.dateButton} onPress={() => setShowHasta(true)}>
        <Text>{fechaHasta ? fechaHasta.toLocaleDateString() : "Hasta 📅"}</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.searchButton} onPress={onBuscar}>
        <Text style={styles.searchText}>Buscar</Text>
      </TouchableOpacity>

      {showDesde && (
        <DateTimePicker
          value={fechaDesde || new Date()}
          mode="date"
          onChange={(e, date) => {
            setShowDesde(false);
            if (date) setFechaDesde(date);
          }}
        />
      )}

      {showHasta && (
        <DateTimePicker
          value={fechaHasta || new Date()}
          mode="date"
          onChange={(e, date) => {
            setShowHasta(false);
            if (date) setFechaHasta(date);
          }}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  filterContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    paddingVertical: 8,
    backgroundColor: "#A7F3D0",
    borderRadius: 12,
    margin: 8,
  },
  label: {
    fontWeight: "bold",
    color: "#00324D",
  },
  dateButton: {
    backgroundColor: "#fff",
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderRadius: 10,
  },
  searchButton: {
    backgroundColor: "#10b981",
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 10,
  },
  searchText: {
    color: "#fff",
    fontWeight: "bold",
  },
});
