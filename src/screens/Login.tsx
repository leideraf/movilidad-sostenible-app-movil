// src/screens/Login.tsx
import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { useAuth } from "../context/AuthContext";

export default function Login({ navigation }: any) {
  const [correo, setCorreo] = useState("");
  const [contrasena, setContrasena] = useState("");
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<{
    correo?: string;
    contrasena?: string;
  }>({});

  const { login } = useAuth();

  // ✅ Validar email
  const isValidEmail = (email: string): boolean => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  };

  // ✅ Validar formulario
  const validateForm = (): boolean => {
    const newErrors: typeof errors = {};
    if (!correo.trim()) newErrors.correo = "El email es requerido";
    else if (!isValidEmail(correo)) newErrors.correo = "Email inválido";
    if (!contrasena.trim()) newErrors.contrasena = "La contraseña es requerida";
    else if (contrasena.length < 6)
      newErrors.contrasena = "Mínimo 6 caracteres";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // ✅ Manejar login
  const handleLogin = async () => {
    if (!validateForm()) return;
    try {
      setLoading(true);
      console.log("🔐 Intentando iniciar sesión...");

      await login(correo.trim().toLowerCase(), contrasena);
      console.log("✅ Inicio de sesión exitoso");

      // La navegación se maneja automáticamente por AuthContext/AppNavigator
    } catch (error: any) {
      console.error("❌ Error en login:", error);
      Alert.alert(
        "Error de inicio de sesión",
        error.message || "Credenciales incorrectas o servidor no disponible"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={styles.container}
    >
      <View style={styles.content}>
        <Text style={styles.title}>Iniciar sesión</Text>
        <Text style={styles.subtitle}>Bienvenido a Movilidad Sostenible</Text>

        {/* Correo */}
        <View style={styles.inputContainer}>
          <TextInput
            placeholder="Correo electrónico"
            value={correo}
            onChangeText={(text) => {
              setCorreo(text);
              if (errors.correo) setErrors({ ...errors, correo: undefined });
            }}
            style={[styles.input, errors.correo && styles.inputError]}
            editable={!loading}
            keyboardType="email-address"
            autoCapitalize="none"
            placeholderTextColor="#999"
          />
          {errors.correo && (
            <Text style={styles.errorText}>{errors.correo}</Text>
          )}
        </View>

        {/* Contraseña */}
        <View style={styles.inputContainer}>
          <TextInput
            placeholder="Contraseña"
            value={contrasena}
            onChangeText={(text) => {
              setContrasena(text);
              if (errors.contrasena)
                setErrors({ ...errors, contrasena: undefined });
            }}
            style={[styles.input, errors.contrasena && styles.inputError]}
            secureTextEntry
            editable={!loading}
            placeholderTextColor="#999"
          />
          {errors.contrasena && (
            <Text style={styles.errorText}>{errors.contrasena}</Text>
          )}
        </View>

        {/* Botón Entrar */}
        <TouchableOpacity
          style={[styles.button, loading && styles.buttonDisabled]}
          onPress={handleLogin}
          disabled={loading}
          activeOpacity={0.8}
        >
          {loading ? (
            <ActivityIndicator size="small" color="#fff" />
          ) : (
            <Text style={styles.buttonText}>Entrar</Text>
          )}
        </TouchableOpacity>

        {/* Link a registro */}
        <View style={styles.linkContainer}>
          <Text style={styles.linkText}>¿No tienes cuenta? </Text>
          <TouchableOpacity
            onPress={() => navigation.navigate("Register")}
            disabled={loading}
          >
            <Text style={styles.linkHighlight}>Regístrate aquí</Text>
          </TouchableOpacity>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  content: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: "700",
    color: "#0E8C3F",
    marginBottom: 8,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 15,
    color: "#666",
    textAlign: "center",
    marginBottom: 30,
  },
  inputContainer: {
    marginBottom: 16,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    padding: 14,
    fontSize: 15,
    backgroundColor: "#f9f9f9",
  },
  inputError: {
    borderColor: "#ff4444",
    backgroundColor: "#fff5f5",
  },
  errorText: {
    fontSize: 12,
    color: "#ff4444",
    marginTop: 4,
  },
  button: {
    backgroundColor: "#0E8C3F",
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 10,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 16,
  },
  linkContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 16,
  },
  linkText: {
    color: "#666",
    fontSize: 14,
  },
  linkHighlight: {
    color: "#0E8C3F",
    fontSize: 14,
    fontWeight: "600",
  },
});


