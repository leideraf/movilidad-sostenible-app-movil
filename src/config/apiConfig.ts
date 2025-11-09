// src/config/apiConfig.ts
import axios, { AxiosError } from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";

/**
 * 🌐 Configuración global de Axios
 * Base URL dinámica según entorno (emulador o físico)
 */
const LOCAL_IP = "192.168.0.117"; // 👈 tu IP local
const API_BASE_URL = `http://${LOCAL_IP}:8000`;

export const API = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
  timeout: 15000,
});

// 🔐 Interceptor de REQUEST: adjunta token automáticamente
API.interceptors.request.use(async (config) => {
  try {
    const token = await AsyncStorage.getItem("access_token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
      console.log("🔑 Token agregado al request");
    }
  } catch (err) {
    console.error("❌ Error al adjuntar token:", err);
  }
  return config;
});

// 🛡️ Interceptor de RESPONSE: manejo centralizado de errores
API.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    console.error("❌ Error en respuesta:", {
      status: error.response?.status,
      url: error.config?.url,
      message: error.message,
    });

    if (error.response?.status === 401) {
      console.warn("⚠️ Token expirado o inválido, cerrando sesión...");
      await AsyncStorage.multiRemove([
        "access_token",
        "token",
        "user",
        "usuario_id",
      ]);
    }

    return Promise.reject(error);
  }
);

console.log("🌍 API conectada con:", API_BASE_URL);
export default API;
