import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  ScrollView,
} from "react-native";
import PageHeader from "../components/PageHeader";
import RutasFilter from "../components/Rutas/RutasFilter";
import RutasTable from "../components/Rutas/RutasTable";
import { getRutasUsuario } from "../services/rutasService";

export default function RutasScreen() {
  const [fechaDesde, setFechaDesde] = useState<Date | null>(null);
  const [fechaHasta, setFechaHasta] = useState<Date | null>(null);
  const [rutas, setRutas] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const cargarRutas = async () => {
    try {
      setLoading(true);
      const desdeStr = fechaDesde
        ? fechaDesde.toISOString().split("T")[0]
        : undefined;
      const hastaStr = fechaHasta
        ? fechaHasta.toISOString().split("T")[0]
        : undefined;

      const data = await getRutasUsuario(desdeStr, hastaStr);

      console.log("✅ Rutas recibidas:", data);

      // 🔥 Aseguramos que se guarde la lista, no el objeto completo
      if (Array.isArray(data)) {
        setRutas(data);
      } else if (data?.data) {
        setRutas(data.data);
      } else {
        setRutas([]);
      }
    } catch (error) {
      console.error("❌ Error cargando rutas:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    cargarRutas();
  }, []);

  return (
    <View style={styles.container}>
      {/* 🧭 Header principal */}
      <PageHeader
        title="Rutas"
        phrase="Resumen de tu impacto y desempeño en movilidad sostenible"
      />

      {/* 🎯 Filtros */}
      <RutasFilter
        fechaDesde={fechaDesde}
        fechaHasta={fechaHasta}
        setFechaDesde={setFechaDesde}
        setFechaHasta={setFechaHasta}
        onBuscar={cargarRutas}
      />

      {/* 📊 Contenido */}
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        {loading ? (
          <ActivityIndicator
            size="large"
            color="#10b981"
            style={{ marginTop: 40 }}
          />
        ) : rutas.length > 0 ? (
          <RutasTable rutas={rutas} />
        ) : (
          <Text style={styles.emptyText}>
            No hay rutas registradas en este rango de fechas.
          </Text>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  scrollContainer: {
    paddingBottom: 40,
  },
  emptyText: {
    textAlign: "center",
    marginTop: 40,
    color: "#6B7280",
    fontSize: 16,
    fontWeight: "500",
  },
});


