import API from "../config/apiConfig";
import AsyncStorage from "@react-native-async-storage/async-storage";

/**
 * 🚴 Servicio para crear rutas
 * Envía los datos de la ruta al backend FastAPI
 */
export const routeCreatorService = {
  /**
   * 📤 Enviar nueva ruta al backend
   */
  createRoute: async (routeData: any) => {
    try {
      console.log("📡 Enviando ruta al backend:", routeData);

      // ✅ Obtener token del almacenamiento local
      const token = await AsyncStorage.getItem("access_token");
      if (!token) {
        console.error("❌ Token no encontrado. No se puede crear la ruta.");
        throw new Error("Token no encontrado");
      }

      // ✅ Enviar token como parámetro en la URL (así lo requiere el backend)
      const response = await API.post("/rutas/crear", routeData, {
        params: { token },
      });

      console.log("✅ Ruta creada exitosamente:", response.data);
      return response.data;
    } catch (error: any) {
      console.error("❌ Error al crear la ruta:", {
        message: error.message,
        status: error.response?.status,
        data: error.response?.data,
      });
      throw error;
    }
  },
};

