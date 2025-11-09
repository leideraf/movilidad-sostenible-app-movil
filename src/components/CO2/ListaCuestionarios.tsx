// src/components/CO2/ListaCuestionarios.tsx
"use client";
import React, { useEffect, useState } from "react";
import { View, Text, TouchableOpacity, ActivityIndicator, Alert, StyleSheet, ScrollView } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { cuestionarioService } from "../../services/respuesta_cuestionario";

interface Cuestionario {
  id: number;
  tipo_transporte: number;
  uso_veces_por_semana: number;
  viajes_por_dia: number;
  tiempo_promedio_casa_trabajo: number;
  distancia_casa_trabajo: number;
  emision_diaria: number;
  emision_semanal: number;
  emision_mensual: number;
  emision_por_ruta?: number;
}

interface Props {
  onEditar: (item: any) => void;
  onNuevo: () => void;
  onActualizarPromedio: (promedio: any) => void;
  onCambio?: () => void; // 👈 nuevo prop opcional
}

export default function ListaCuestionarios({ onEditar, onNuevo, onActualizarPromedio, onCambio }: Props) {
  const [cuestionarios, setCuestionarios] = useState<Cuestionario[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    cargarCuestionarios();
  }, []);

  const cargarCuestionarios = async () => {
    try {
      const res = await cuestionarioService.getRespuestasCuestionario();
      setCuestionarios(res.data);
      onActualizarPromedio(res.promedio);
    } catch (error) {
      console.error("❌ Error al cargar cuestionarios:", error);
      Alert.alert("Error", "No se pudieron cargar los cuestionarios.");
    } finally {
      setLoading(false);
    }
  };

  const eliminarCuestionario = async (id: number) => {
    Alert.alert("Eliminar", "¿Deseas eliminar este cálculo?", [
      { text: "Cancelar", style: "cancel" },
      {
        text: "Eliminar",
        style: "destructive",
        onPress: async () => {
          try {
            await cuestionarioService.eliminarCuestionario(id);
            setCuestionarios((prev) => prev.filter((c) => c.id !== id));
            Alert.alert("Eliminado", "El cuestionario se eliminó correctamente.");
            if (onCambio) onCambio(); // 👈 notifica al padre
          } catch {
            Alert.alert("Error", "No se pudo eliminar el cuestionario.");
          }
        },
      },
    ]);
  };

  if (loading) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color="#44A449" />
        <Text style={{ color: "#4B9460" }}>Cargando cuestionarios...</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      {cuestionarios.length === 0 ? (
        <View style={styles.empty}>
          <Ionicons name="leaf-outline" size={42} color="#44A449" />
          <Text style={styles.emptyText}>Aún no tienes cálculos guardados 🌿</Text>
          <TouchableOpacity style={styles.addButton} onPress={onNuevo}>
            <Ionicons name="add-circle-outline" size={22} color="#fff" />
            <Text style={styles.addText}>Agregar cálculo</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <>
          {cuestionarios.map((item, index) => (
            <View key={item.id} style={styles.card}>
              <Text style={styles.title}>Transporte #{index + 1}</Text>
              <Text style={styles.text}>Tipo transporte ID: {item.tipo_transporte}</Text>
              <Text style={styles.text}>Distancia: {item.distancia_casa_trabajo} km</Text>
              <Text style={styles.text}>Emisión por ruta: {item.emision_por_ruta ?? 0} kg</Text>
              <Text style={styles.text}>Emisión diaria: {item.emision_diaria} kg</Text>
              <Text style={styles.text}>Emisión semanal: {item.emision_semanal} kg</Text>
              <Text style={styles.text}>Emisión mensual: {item.emision_mensual} kg</Text>

              <View style={styles.buttons}>
                <TouchableOpacity style={styles.edit} onPress={() => onEditar(item)}>
                  <Text style={styles.buttonText}>Editar</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.delete} onPress={() => eliminarCuestionario(item.id)}>
                  <Text style={styles.buttonText}>Eliminar</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}

          <TouchableOpacity style={styles.addButton} onPress={onNuevo}>
            <Ionicons name="add-circle-outline" size={22} color="#fff" />
            <Text style={styles.addText}>Agregar otro cálculo</Text>
          </TouchableOpacity>
        </>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { paddingBottom: 20 },
  loading: { flex: 1, alignItems: "center", justifyContent: "center", marginTop: 30 },
  empty: { alignItems: "center", marginTop: 40 },
  emptyText: { color: "#4B9460", marginTop: 10 },
  addButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#44A449",
    padding: 12,
    borderRadius: 10,
    marginTop: 15,
  },
  addText: { color: "#fff", fontWeight: "bold", marginLeft: 5 },
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 15,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#D8F3DC",
  },
  title: { fontWeight: "bold", color: "#155E2E", marginBottom: 8 },
  text: { color: "#2D6A4F", marginBottom: 3 },
  buttons: { flexDirection: "row", justifyContent: "space-between", marginTop: 10 },
  edit: { backgroundColor: "#44A449", padding: 8, borderRadius: 8, width: "48%", alignItems: "center" },
  delete: { backgroundColor: "#E74C3C", padding: 8, borderRadius: 8, width: "48%", alignItems: "center" },
  buttonText: { color: "#fff", fontWeight: "bold" },
});

