"use client";
import React, { useEffect, useMemo, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  Alert,
  StyleSheet,
  SafeAreaView,
} from "react-native";
import { Picker } from "@react-native-picker/picker";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import API from "../../config/apiConfig";
import { cuestionarioService } from "../../services/respuesta_cuestionario";

interface Pregunta {
  id: number;
  pregunta: string;
}

interface Transporte {
  id: number;
  tipo_transporte: string;
  emision_co2: number | null;
  velocidad_promedio: number | null;
}

interface Props {
  modoEdicion?: boolean;
  datosIniciales?: {
    id: number;
    tipo_transporte: number;
    uso_veces_por_semana?: number;
    viajes_por_dia?: number;
    tiempo_promedio_casa_trabajo?: number;
  } | null;
  onFinalizar: () => void;   // se usa al guardar o actualizar
  onCancelar: () => void;    // obligatorio para mantener la vista en el módulo
}

export default function CuestionarioCO2({
  modoEdicion = false,
  datosIniciales = null,
  onFinalizar,
  onCancelar,
}: Props) {
  const [preguntas, setPreguntas] = useState<Pregunta[]>([]);
  const [transportes, setTransportes] = useState<Transporte[]>([]);
  const [selectedTransporte, setSelectedTransporte] = useState<number | undefined>(undefined);
  const [respuestas, setRespuestas] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);

  // asigna nombre de campo a cada pregunta
  const inferCampo = (texto: string, index: number) => {
    const t = (texto || "").toLowerCase();
    if (index === 0) return "tipo_transporte";
    if (t.includes("semana")) return "uso_veces_por_semana";
    if (t.includes("viaje")) return "viajes_por_dia";
    if (t.includes("tiempo") || t.includes("minut")) return "tiempo_promedio_casa_trabajo";
    return `campo_${index}`;
  };

  const estructura = useMemo(
    () => preguntas.map((p, idx) => ({ ...p, campo: inferCampo(p.pregunta, idx) })),
    [preguntas]
  );

  // 🚀 cargar datos iniciales
  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = await AsyncStorage.getItem("access_token");
        const [pregRes, transRes] = await Promise.all([
          API.get("/formulario/listar", { params: { token } }),
          API.get("/tipo-transporte/listar", { params: { token } }),
        ]);
        setPreguntas(pregRes.data.data || []);
        setTransportes(transRes.data.data || []);

        if (modoEdicion && datosIniciales) {
          setSelectedTransporte(datosIniciales.tipo_transporte);
          setRespuestas({
            uso_veces_por_semana: String(datosIniciales.uso_veces_por_semana ?? ""),
            viajes_por_dia: String(datosIniciales.viajes_por_dia ?? ""),
            tiempo_promedio_casa_trabajo: String(datosIniciales.tiempo_promedio_casa_trabajo ?? ""),
          });
        } else {
          setSelectedTransporte(undefined);
          setRespuestas({});
        }
      } catch {
        Alert.alert("Error", "No se pudieron cargar los datos del cuestionario.");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [modoEdicion, datosIniciales?.id]); // se actualiza cuando cambias entre editar/nuevo

  const handleGuardar = async () => {
    if (!selectedTransporte) return Alert.alert("Falta información", "Selecciona un transporte.");

    const payload = {
      tipo_transporte: selectedTransporte,
      uso_veces_por_semana: parseInt(respuestas["uso_veces_por_semana"] || "0"),
      viajes_por_dia: parseInt(respuestas["viajes_por_dia"] || "0"),
      tiempo_promedio_casa_trabajo: parseFloat(respuestas["tiempo_promedio_casa_trabajo"] || "0"),
    };

    try {
      setSending(true);
      if (modoEdicion && datosIniciales?.id) {
        await cuestionarioService.actualizarCuestionario(datosIniciales.id, payload);
        Alert.alert("Actualizado", "Tu cuestionario se actualizó correctamente.");
      } else {
        await cuestionarioService.crearCuestionario(payload);
        Alert.alert("Guardado", "Tu cuestionario se guardó correctamente.");
      }
      onFinalizar(); // recarga lista y cierra
    } catch {
      Alert.alert("Error", "No se pudo guardar el cuestionario.");
    } finally {
      setSending(false);
    }
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#44A449" />
        <Text style={styles.textLoading}>Cargando cuestionario...</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Ionicons name="leaf-outline" size={36} color="#44A449" />
          <Text style={styles.title}>
            {modoEdicion ? "Editar Cuestionario" : "Nuevo Cuestionario"}
          </Text>
          <Text style={styles.subtitle}>
            Responde para calcular tu huella de carbono.
          </Text>
        </View>

        <View style={styles.formContainer}>
          {estructura.map((p, i) => (
            <View key={p.id || i} style={styles.block}>
              <Text style={styles.label}>
                {i + 1}. {p.pregunta}
              </Text>

              {i === 0 ? (
                <View style={styles.pickerContainer}>
                  <Picker
                    selectedValue={selectedTransporte}
                    onValueChange={(v) => setSelectedTransporte(v)}
                  >
                    <Picker.Item label="Selecciona un transporte..." value={undefined} />
                    {transportes.map((t) => (
                      <Picker.Item
                        key={t.id}
                        label={`${t.tipo_transporte} (${t.emision_co2 ?? 0} kg CO₂/km)`}
                        value={t.id}
                      />
                    ))}
                  </Picker>
                </View>
              ) : (
                <TextInput
                  keyboardType="numeric"
                  placeholder="Ej: 3"
                  value={respuestas[p.campo] ?? ""}
                  onChangeText={(text) =>
                    setRespuestas((prev) => ({ ...prev, [p.campo]: text }))
                  }
                  style={styles.input}
                />
              )}
            </View>
          ))}
        </View>

        <View style={{ height: 90 }} />
      </ScrollView>

      {/* 🔘 Botones fijos */}
      <View style={styles.fixedButtons}>
        <TouchableOpacity
          onPress={onCancelar}
          style={[styles.btn, styles.cancelBtn]}
          disabled={sending}
        >
          <Ionicons name="close-circle-outline" size={18} color="#44A449" />
          <Text style={styles.cancelText}>Cancelar</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={handleGuardar}
          style={[styles.btn, styles.saveBtn]}
          disabled={sending}
        >
          {sending ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <>
              <Ionicons name="save-outline" size={18} color="#fff" />
              <Text style={styles.saveText}>
                {modoEdicion ? "Actualizar" : "Guardar"}
              </Text>
            </>
          )}
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

// 🎨 estilo compacto
const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#fff" },
  scroll: { padding: 16 },
  header: { alignItems: "center", marginBottom: 14 },
  title: { fontSize: 20, fontWeight: "700", color: "#1A1A1A", marginTop: 4 },
  subtitle: { textAlign: "center", color: "#666", fontSize: 13, marginTop: 3 },
  formContainer: {
    backgroundColor: "#f9f9f9",
    borderRadius: 14,
    padding: 12,
  },
  block: { marginBottom: 14 },
  label: { fontSize: 14, fontWeight: "600", color: "#222", marginBottom: 4 },
  input: {
    borderWidth: 1,
    borderColor: "#D3D3D3",
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 8,
    fontSize: 14,
    color: "#333",
    backgroundColor: "#fff",
  },
  pickerContainer: {
    borderWidth: 1,
    borderColor: "#D3D3D3",
    borderRadius: 8,
    backgroundColor: "#fff",
  },
  fixedButtons: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 10,
    paddingHorizontal: 20,
    backgroundColor: "#f8f8f8",
    borderTopWidth: 1,
    borderTopColor: "#e2e2e2",
  },
  btn: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 8,
  },
  saveBtn: { backgroundColor: "#44A449" },
  cancelBtn: { borderWidth: 1.3, borderColor: "#44A449" },
  saveText: { color: "#fff", fontSize: 14, fontWeight: "600", marginLeft: 5 },
  cancelText: { color: "#44A449", fontSize: 14, fontWeight: "600", marginLeft: 5 },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  textLoading: { marginTop: 10, color: "#666" },
});












