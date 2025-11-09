import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, ActivityIndicator } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { routeService } from "../../services/routeService";
import { onRouteCompleted } from "../../utils/routeEvents";

export default function RouteHistory() {
  const [ultimaRuta, setUltimaRuta] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUltimaRuta = async () => {
      try {
        const ruta = await routeService.getLastRoute();
        setUltimaRuta(ruta);
      } catch (error) {
        console.error("❌ Error obteniendo última ruta:", error);
      } finally {
        setLoading(false);
      }
    };

    // 🟢 1. Cargar la última ruta al montar
    fetchUltimaRuta();

    // 🟢 2. Escuchar evento de "ruta completada" para recargar historial
    const unsubscribe = onRouteCompleted(() => {
      console.log("🔄 Evento recibido: recargando historial de rutas...");
      setLoading(true);
      fetchUltimaRuta();
    });

    // 🧹 3. Limpiar el escuchador al desmontar
    return () => unsubscribe();
  }, []);

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="small" color="#10b981" />
        <Text style={styles.loadingText}>Cargando última ruta...</Text>
      </View>
    );
  }

  if (!ultimaRuta) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>Aún no has registrado rutas 🚴‍♀️</Text>
      </View>
    );
  }

  // 🔹 Mapeo de transporte
  const transportes: any = {
    1: "Bicicleta",
    2: "Caminar",
    3: "Moto eléctrica",
    4: "Carro compartido",
    5: "Transporte público",
    6: "Otro",
  };

  const transporte = transportes[ultimaRuta.transporte] || "Desconocido";
  const duracion =
    ultimaRuta.tiempo > 59
      ? `${Math.floor(ultimaRuta.tiempo / 60)}h ${ultimaRuta.tiempo % 60}min`
      : `${ultimaRuta.tiempo} min`;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <MaterialCommunityIcons name="map-marker-path" size={26} color="#0E8C3F" />
        <Text style={styles.title}>Última ruta registrada</Text>
      </View>

      <View style={styles.details}>
        <View style={styles.row}>
          <Text style={styles.label}>📅 Fecha:</Text>
          <Text style={styles.value}>{ultimaRuta.fecha}</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>🕒 Hora:</Text>
          <Text style={styles.value}>{ultimaRuta.hora}</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>🚲 Medio:</Text>
          <Text style={styles.value}>{transporte}</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>📏 Distancia:</Text>
          <Text style={styles.value}>{ultimaRuta.distancia} km</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>⏱️ Duración:</Text>
          <Text style={styles.value}>{duracion}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#ffffff",
    padding: 18,
    borderRadius: 16,
    marginHorizontal: 12,
    marginVertical: 10,
    elevation: 4,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 6,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  title: {
    fontSize: 17,
    fontWeight: "bold",
    marginLeft: 8,
    color: "#0E8C3F",
  },
  details: {
    gap: 6,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 2,
  },
  label: {
    fontSize: 14,
    color: "#4B5563",
    fontWeight: "600",
  },
  value: {
    fontSize: 14,
    color: "#1F2937",
    fontWeight: "500",
  },
  emptyContainer: {
    padding: 16,
    alignItems: "center",
  },
  emptyText: {
    color: "#6b7280",
  },
  loadingContainer: {
    padding: 16,
    alignItems: "center",
  },
  loadingText: {
    color: "#6b7280",
    marginTop: 6,
  },
});



