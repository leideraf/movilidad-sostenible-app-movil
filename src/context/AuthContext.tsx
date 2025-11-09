// src/context/AuthContext.tsx
import React, { createContext, useContext, useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  loginUser,
  registerUser,
  verifyToken,
  getUserProfile,
} from "../services/userService";

export interface User {
  id: number;
  nombre: string;
  correo: string;
}

interface AuthContextType {
  user: User | null;
  token: string | null;
  loading: boolean;
  isSignedIn: boolean;
  login: (correo: string, contrasena: string) => Promise<void>;
  register: (nombre: string, correo: string, contrasena: string) => Promise<void>;
  logout: () => Promise<void>;
  checkAuth: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [isSignedIn, setIsSignedIn] = useState(false);

  /**
   * 🔍 Verificar autenticación al iniciar la app
   */
  const checkAuth = async () => {
    setLoading(true);
    try {
      const storedToken = await AsyncStorage.getItem("access_token");
      const storedUser = await AsyncStorage.getItem("user");

      if (storedToken && storedUser) {
        const isValid = await verifyToken();
        if (isValid) {
          const parsedUser = JSON.parse(storedUser);
          setUser(parsedUser);
          setToken(storedToken);
          setIsSignedIn(true);
          // ✅ Restaurar también el usuario_id en AsyncStorage
          await AsyncStorage.setItem("usuario_id", String(parsedUser.id));
          console.log("✅ Sesión restaurada automáticamente");
        } else {
          await logout();
        }
      } else {
        setIsSignedIn(false);
      }
    } catch (e) {
      console.error("❌ Error al verificar sesión:", e);
      await logout();
    } finally {
      setLoading(false);
    }
  };

  /**
   * 🔐 Login
   */
  const login = async (correo: string, contrasena: string) => {
    setLoading(true);
    try {
      const { user, token } = await loginUser(correo, contrasena);
      // ✅ Guardar token, usuario y su ID
      await AsyncStorage.multiSet([
        ["access_token", token],
        ["usuario_id", String(user.id)],
        ["user", JSON.stringify(user)],
      ]);

      setUser(user);
      setToken(token);
      setIsSignedIn(true);
      console.log("✅ Login exitoso:", user.nombre);
    } catch (error) {
      console.error("❌ Error de login:", error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  /**
   * 📝 Registro
   */
  const register = async (nombre: string, correo: string, contrasena: string) => {
    setLoading(true);
    try {
      const { user, token } = await registerUser(nombre, correo, contrasena);
      await AsyncStorage.multiSet([
        ["user", JSON.stringify(user)],
        ["access_token", token],
        ["usuario_id", String(user.id)], // ✅ también lo guardamos aquí
      ]);

      setUser(user);
      setToken(token);
      setIsSignedIn(true);
      console.log("✅ Registro exitoso:", user.nombre);
    } catch (error) {
      console.error("❌ Error de registro:", error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  /**
   * 🚪 Logout
   */
  const logout = async () => {
    console.log("🚪 Cerrando sesión...");
    await AsyncStorage.multiRemove(["user", "access_token", "usuario_id"]);
    setUser(null);
    setToken(null);
    setIsSignedIn(false);
  };

  // 🟢 Ejecutar checkAuth al montar la app
  useEffect(() => {
    checkAuth();
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        isSignedIn,
        login,
        register,
        logout,
        checkAuth,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

/**
 * Hook para acceder al contexto de autenticación
 */
export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth debe usarse dentro de AuthProvider");
  return ctx;
}


