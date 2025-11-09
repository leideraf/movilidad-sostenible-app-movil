import API from "../config/apiConfig";
import AsyncStorage from "@react-native-async-storage/async-storage";

export const datosTotalesService = {
  /**
   * 📊 Obtiene datos totales según el tipo seleccionado:
   * - "distancia" o "tiempo" → rutas/datos_totales
   * - "co2" → co2/datos_totales
   * - "puntos" → puntos/datos_totales
   */
  obtenerDatos: async (tipo: "distancia" | "tiempo" | "co2" | "puntos") => {
    try {
      const token = await AsyncStorage.getItem("access_token");
      if (!token) throw new Error("Token no encontrado");

      let endpoint = "";
      if (tipo === "distancia" || tipo === "tiempo") {
        endpoint = `/rutas/datos_totales?token=${token}`;
      } else if (tipo === "co2") {
        endpoint = `/co2/datos_totales?token=${token}`;
      } else if (tipo === "puntos") {
        endpoint = `/puntos/datos_totales?token=${token}`;
      }

      const res = await API.get(endpoint);
      const data = res.data?.data || {};

      // ✅ Manejamos los nombres posibles
      if (tipo === "distancia") {
        return {
          success: true,
          data: {
            promedio:
              data.promedio ??
              data.distancia_promedio ??
              data.promedio_distancia ??
              0,
            total:
              data.total ??
              data.distancia_total ??
              data.total_distancia ??
              0,
            rutas: data.rutas ?? 0,
          },
        };
      }

      if (tipo === "tiempo") {
        return {
          success: true,
          data: {
            promedio:
              data.promedio_tiempo ??
              data.tiempo_promedio ??
              data.promedioTiempo ??
              0,
            total:
              data.total_tiempo ??
              data.tiempo_total ??
              data.totalTiempo ??
              0,
            rutas: data.rutas ?? 0,
          },
        };
      }

      return res.data;
    } catch (error: any) {
      console.error("❌ Error al obtener datos totales:", {
        message: error.message,
        url: error.config?.url,
        status: error.response?.status,
        data: error.response?.data,
      });
      throw error;
    }
  },
};





