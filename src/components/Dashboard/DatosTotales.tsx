import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, ActivityIndicator } from "react-native";
import { datosTotalesService } from "../../services/datos_totales";

interface Props {
  tipo: "distancia" | "tiempo" | "co2" | "puntos";
}

export default function DatosTotales({ tipo }: Props) {
  const [datos, setDatos] = useState<{ promedio: number; total: number; rutas: number } | null>(
    null
  );
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const result = await datosTotalesService.obtenerDatos(tipo);

        if (result?.data) {
          setDatos(result.data);
        } else {
          setDatos({ promedio: 0, total: 0, rutas: 0 });
        }
      } catch (error) {
        console.error("❌ Error al cargar datos totales:", error);
        setDatos({ promedio: 0, total: 0, rutas: 0 });
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [tipo]);

  if (loading) {
    return (
      <View style={styles.loaderContainer}>
        <ActivityIndicator size="large" color="#44A449" />
      </View>
    );
  }

  const unidad =
    tipo === "distancia"
      ? "km"
      : tipo === "tiempo"
      ? "min"
      : tipo === "puntos"
      ? "pts"
      : "kg";

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Promedio</Text>
        <Text style={styles.value}>{datos?.promedio?.toFixed(2) ?? "0.00"} {unidad}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.title}>Total</Text>
        <Text style={styles.value}>{datos?.total?.toFixed(2) ?? "0.00"} {unidad}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.title}>Rutas</Text>
        <Text style={styles.value}>{datos?.rutas ?? 0}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginHorizontal: 16,
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    paddingVertical: 12,
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  card: {
    alignItems: "center",
    flex: 1,
  },
  title: {
    fontSize: 13,
    color: "#666",
    fontWeight: "500",
  },
  value: {
    fontSize: 16,
    color: "#44A449",
    fontWeight: "bold",
    marginTop: 4,
  },
  loaderContainer: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 20,
  },
});


