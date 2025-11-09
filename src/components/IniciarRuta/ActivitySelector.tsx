// src/components/IniciarRuta/ActivitySelector.tsx
import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, ActivityIndicator, Alert } from "react-native";
import { Picker } from "@react-native-picker/picker";
import { transportService } from "../../services/transportService";

interface Transport {
  id: number;
  nombre: string;
  puntos: number;
  emision_co2: number;
}

interface Props {
  onSelectTransport: (transportId: number | null) => void;
}

export default function ActivitySelector({ onSelectTransport }: Props) {
  const [transports, setTransports] = useState<Transport[]>([]);
  const [selectedTransport, setSelectedTransport] = useState<number | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    const loadTransports = async () => {
      setLoading(true);
      try {
        const data = await transportService.getAll();
        setTransports(data);
      } catch (error) {
        console.error("❌ Error cargando transportes:", error);
        Alert.alert("Error", "No se pudieron cargar los tipos de transporte.");
      } finally {
        setLoading(false);
      }
    };

    loadTransports();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Selecciona tu medio de transporte</Text>

      {loading ? (
        <ActivityIndicator size="small" color="#0EA13F" />
      ) : (
        <View style={styles.pickerContainer}>
          <Picker
            selectedValue={selectedTransport}
            onValueChange={(value: number | null) => {
              setSelectedTransport(value);
              onSelectTransport(value);
              console.log("🚴 Transporte seleccionado (id):", value);
            }}
          >
            <Picker.Item label="-- Selecciona --" value={null} />
            {transports.map((t) => (
              <Picker.Item key={t.id} label={t.nombre} value={t.id} />
            ))}
          </Picker>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 10,
  },
  label: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 6,
  },
  pickerContainer: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
  },
});

