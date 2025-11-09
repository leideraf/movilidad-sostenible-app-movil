"use client";
import React, { useState, useEffect } from "react";
import { View, Text, StyleSheet } from "react-native";
import ListaCuestionarios from "../components/CO2/ListaCuestionarios";
import CuestionarioCO2 from "../components/CO2/CuestionarioCO2";
import CalculoCO2 from "../components/CO2/CalculoCO2";
import { cuestionarioService } from "../services/respuesta_cuestionario";

export default function EmisionCo2() {
  const [modo, setModo] = useState<"lista" | "formulario">("lista");
  const [promedio, setPromedio] = useState({ diaria: 0, semanal: 0, mensual: 0 });
  const [editando, setEditando] = useState<any>(null);

  // 🔄 Nueva función: recarga cuestionarios y promedio
  const refrescarDatos = async () => {
    try {
      const res = await cuestionarioService.getRespuestasCuestionario();
      if (res.promedio) {
        setPromedio(res.promedio);
      }
    } catch (error) {
      console.error("❌ Error al actualizar promedio:", error);
    }
  };

  const volverALista = () => {
    setModo("lista");
    setEditando(null);
    refrescarDatos(); // 👈 recalcular cuando vuelves del formulario
  };

  useEffect(() => {
    refrescarDatos(); // carga inicial
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Calcula tu emisión de CO₂</Text>
        <Text style={styles.subtitle}>y reduce tu impacto ambiental 🌿</Text>
      </View>

      {modo === "lista" ? (
        <>
          <ListaCuestionarios
            onEditar={(item) => {
              setEditando(item);
              setModo("formulario");
            }}
            onNuevo={() => {
              setEditando(null);
              setModo("formulario");
            }}
            onActualizarPromedio={(p) => setPromedio(p)}
            onCambio={refrescarDatos} // 👈 nuevo callback para actualizaciones
          />
          <CalculoCO2 promedio={promedio} />
        </>
      ) : (
        <CuestionarioCO2
          key={editando?.id ?? "nuevo"}
          modoEdicion={!!editando}
          datosIniciales={editando}
          onFinalizar={volverALista}
          onCancelar={volverALista}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#CFF8D6", padding: 15 },
  header: { alignItems: "center", marginBottom: 10 },
  title: { fontSize: 18, fontWeight: "700", color: "#155E2E" },
  subtitle: { fontSize: 14, color: "#4B9460", textAlign: "center" },
});





