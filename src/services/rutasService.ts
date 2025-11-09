// src/services/rutasService.ts
import API from "../config/apiConfig";
import AsyncStorage from "@react-native-async-storage/async-storage";

/**
 * 🛰️ Obtener rutas del usuario autenticado
 * Envía el token por query y aplica filtro opcional de fechas.
 */
export const getRutasUsuario = async (fechaDesde?: string, fechaHasta?: string) => {
  try {
    console.log("📡 Solicitando rutas del usuario...");

    const token = await AsyncStorage.getItem("access_token");
    if (!token) throw new Error("Token no encontrado");

    const params: any = { token };

    if (fechaDesde) params.desde = fechaDesde;
    if (fechaHasta) params.hasta = fechaHasta;

    const response = await API.get("/rutas/listar_usuario", { params });

    // ✅ El backend devuelve { success, total, data }
    return response.data.data || [];
  } catch (error: any) {
    console.error("❌ Error al obtener rutas:", error);
    throw error;
  }
};



