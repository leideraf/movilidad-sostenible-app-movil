// src/services/routeService.ts
import API from "../config/apiConfig";
import AsyncStorage from "@react-native-async-storage/async-storage";

/**
 * 🌿 Servicio central para las rutas del usuario (consultas)
 */
export const routeService = {
  /**
   * 📦 Obtener todas las rutas del usuario autenticado
   */
  getUserRoutes: async () => {
    try {
      const response = await API.get("/rutas/mis-rutas");
      console.log("📦 Rutas obtenidas del backend:", response.data);
      return response.data.data || response.data;
    } catch (error: any) {
      console.error("❌ Error al obtener rutas del usuario:", error);
      throw error;
    }
  },

  /**
   * 🧭 Obtener la última ruta registrada del usuario
   */
  getLastRoute: async () => {
    try {
      const token = await AsyncStorage.getItem("access_token");
      if (!token) throw new Error("Token no encontrado");

      const response = await API.get("/rutas/ultima", { params: { token } });
      console.log("📦 Última ruta recibida del backend:", response.data);
      return response.data.data || response.data;
    } catch (error: any) {
      console.error("❌ Error en getLastRoute:", error);
      throw error;
    }
  },
};








