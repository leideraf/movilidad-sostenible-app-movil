// services/respuesta_cuestionario.ts
import API from "../config/apiConfig";
import AsyncStorage from "@react-native-async-storage/async-storage";

export const cuestionarioService = {
  /**
   * 📌 Crear una nueva respuesta de cuestionario CO₂
   */
  crearCuestionario: async (data: any) => {
    try {
      const token = await AsyncStorage.getItem("access_token");
      if (!token) throw new Error("Token no encontrado en AsyncStorage");

      // ⚠️ IMPORTANTE: incluir id_pregunta
      const payload = {
        id_pregunta: Number(data.id_pregunta ?? 1), // 👈 puedes ajustar según la plantilla de preguntas
        tipo_transporte: Number(data.tipo_transporte),
        uso_veces_por_semana: Number(data.uso_veces_por_semana),
        viajes_por_dia: Number(data.viajes_por_dia),
        tiempo_promedio_casa_trabajo: Number(data.tiempo_promedio_casa_trabajo),
      };

      console.log("📤 Enviando payload:", JSON.stringify(payload));

      const res = await API.post(`/respuestas-co2/crear?token=${token}`, payload, {
        headers: { "Content-Type": "application/json" },
      });

      console.log("✅ Cuestionario creado:", res.data);
      return res.data;
    } catch (error: any) {
      console.error("❌ Error al crear cuestionario:", {
        message: error.message,
        status: error.response?.status,
        data: error.response?.data,
        url: error.config?.url,
      });
      throw error;
    }
  },

  /**
   * 📄 Listar todas las respuestas del usuario autenticado
   */
  getRespuestasCuestionario: async () => {
    try {
      const token = await AsyncStorage.getItem("access_token");
      if (!token) throw new Error("Token no encontrado en AsyncStorage");

      const res = await API.get(`/respuestas-co2/mis-respuestas?token=${token}`);
      return res.data;
    } catch (error) {
      console.error("❌ Error al listar cuestionarios:", error);
      throw error;
    }
  },

  /**
   * ✏️ Actualizar una respuesta existente
   */
  actualizarCuestionario: async (id: number, data: any) => {
    try {
      const token = await AsyncStorage.getItem("access_token");
      if (!token) throw new Error("Token no encontrado en AsyncStorage");

      const payload = {
        tipo_transporte: Number(data.tipo_transporte),
        uso_veces_por_semana: Number(data.uso_veces_por_semana),
        viajes_por_dia: Number(data.viajes_por_dia),
        tiempo_promedio_casa_trabajo: Number(data.tiempo_promedio_casa_trabajo),
      };

      console.log(`🛠️ Actualizando cuestionario ID ${id} con:`, payload);

      const res = await API.put(`/respuestas-co2/${id}?token=${token}`, payload, {
        headers: { "Content-Type": "application/json" },
      });

      console.log("✅ Cuestionario actualizado:", res.data);
      return res.data;
    } catch (error: any) {
      console.error("❌ Error al actualizar cuestionario:", {
        message: error.message,
        status: error.response?.status,
        data: error.response?.data,
        url: error.config?.url,
      });
      throw error;
    }
  },

  /**
   * 🗑️ Eliminar una respuesta específica
   */
  eliminarCuestionario: async (id: number) => {
    try {
      const token = await AsyncStorage.getItem("access_token");
      if (!token) throw new Error("Token no encontrado en AsyncStorage");

      const res = await API.delete(`/respuestas-co2/${id}?token=${token}`);
      console.log("🗑️ Cuestionario eliminado:", res.data);
      return res.data;
    } catch (error) {
      console.error("❌ Error al eliminar cuestionario:", error);
      throw error;
    }
  },
};







