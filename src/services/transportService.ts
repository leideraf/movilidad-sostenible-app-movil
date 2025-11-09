// src/services/transportService.ts
import API from "../config/apiConfig";
import AsyncStorage from "@react-native-async-storage/async-storage";

/**
 * 🚲 Servicio para consultar los tipos de transporte sostenibles
 * accesibles para los usuarios (endpoint público autenticado)
 */
export const transportService = {
  /**
   * 📦 Obtener todos los transportes sostenibles del backend
   */
  getAll: async () => {
    try {
      // ✅ Obtener token almacenado
      const token = await AsyncStorage.getItem("access_token");
      if (!token) {
        throw new Error("Token no encontrado");
      }

      console.log("🔑 Token agregado al request de transportes");

      // ✅ GET /transportes/?token=XYZ
      const response = await API.get("/transportes/", {
        params: { token },
      });

      console.log("🚴‍♂️ Transportes obtenidos:", response.data);

      return response.data.data || [];
    } catch (error: any) {
      console.error("❌ Error al obtener transportes:", {
        status: error.response?.status,
        message: error.message,
        data: error.response?.data,
      });
      throw error;
    }
  },
};
