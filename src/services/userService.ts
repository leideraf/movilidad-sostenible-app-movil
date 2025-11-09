// src/services/userService.ts
import AsyncStorage from "@react-native-async-storage/async-storage";
import API from "../config/apiConfig";

export interface UserResponse {
  id: number;
  nombre: string;
  correo: string;
}

export interface AuthResponse {
  user: UserResponse;
  access_token: string;
}

/** 📝 Registro de usuario */
export async function registerUser(
  nombre: string,
  correo: string,
  contrasena: string
): Promise<{ user: UserResponse; token: string }> {
  const { data } = await API.post<AuthResponse>("/auth/register", {
    nombre,
    correo,
    contrasena,
  });
  return { user: data.user, token: data.access_token };
}

/** 🔐 Login */
export async function loginUser(
  correo: string,
  contrasena: string
): Promise<{ user: UserResponse; token: string }> {
  const { data } = await API.post<AuthResponse>("/auth/login", {
    correo,
    contrasena,
  });
  return { user: data.user, token: data.access_token };
}

/** 👤 Perfil */
export async function getUserProfile(): Promise<UserResponse> {
  const { data } = await API.get<UserResponse>("/auth/me");
  return data;
}

/** ✅ Verificar token */
export async function verifyToken(): Promise<boolean> {
  try {
    await API.get("/auth/me");
    return true;
  } catch {
    return false;
  }
}

