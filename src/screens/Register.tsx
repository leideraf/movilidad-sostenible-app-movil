// src/screens/Register.tsx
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

export default function Register({ navigation }: any) {
  const [nombre, setNombre] = useState("");
  const [correo, setCorreo] = useState("");
  const [contrasena, setContrasena] = useState("");
  const [confirmar, setConfirmar] = useState("");
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<{
    nombre?: string;
    correo?: string;
    contrasena?: string;
    confirmar?: string;
  }>({});

  const { register } = useAuth();

  // ✅ Validar email
  const isValidEmail = (email: string): boolean => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  };

  // ✅ Validar formulario
  const validateForm = (): boolean => {
    const newErrors: typeof errors = {};

    if (!nombre.trim()) newErrors.nombre = "El nombre es requerido";
    else if (nombre.trim().length < 3)
      newErrors.nombre = "Mínimo 3 caracteres";

    if (!correo.trim()) newErrors.correo = "El email es requerido";
    else if (!isValidEmail(correo)) newErrors.correo = "Email inválido";

    if (!contrasena.trim())
      newErrors.contrasena = "La contraseña es requerida";
    else if (contrasena.length < 6)
      newErrors.contrasena = "Mínimo 6 caracteres";

    if (!confirmar.trim()) newErrors.confirmar = "Confirma tu contraseña";
    else if (contrasena !== confirmar)
      newErrors.confirmar = "Las contraseñas no coinciden";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // ✅ Manejar registro
  const handleRegister = async () => {
    if (!validateForm()) return;
    try {
      setLoading(true);
      console.log("📝 Intentando registro...");

      await register(nombre.trim(), correo.trim().toLowerCase(), contrasena);
      console.log("✅ Registro exitoso");

      // Navegación se maneja automáticamente (AuthContext)
    } catch (error: any) {
      console.error("❌ Error al registrar:", error);
      Alert.alert(
        "Error de registro",
        error.message || "No se pudo completar el registro"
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
        <Text style={styles.title}>Crear cuenta</Text>
        <Text style={styles.subtitle}>Únete a la movilidad sostenible</Text>

        {/* Nombre */}
        <View style={styles.inputContainer}>
          <TextInput
            placeholder="Nombre completo"
            value={nombre}
            onChangeText={(text) => {
              setNombre(text);
              if (errors.nombre) setErrors({ ...errors, nombre: undefined });
            }}
            style={[styles.input, errors.nombre && styles.inputError]}
            editable={!loading}
            placeholderTextColor="#999"
          />
          {errors.nombre && (
            <Text style={styles.errorText}>{errors.nombre}</Text>
          )}
        </View>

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

        {/* Confirmar */}
        <View style={styles.inputContainer}>
          <TextInput
            placeholder="Confirmar contraseña"
            value={confirmar}
            onChangeText={(text) => {
              setConfirmar(text);
              if (errors.confirmar)
                setErrors({ ...errors, confirmar: undefined });
            }}
            style={[styles.input, errors.confirmar && styles.inputError]}
            secureTextEntry
            editable={!loading}
            placeholderTextColor="#999"
          />
          {errors.confirmar && (
            <Text style={styles.errorText}>{errors.confirmar}</Text>
          )}
        </View>

        {/* Botón registrar */}
        <TouchableOpacity
          style={[styles.button, loading && styles.buttonDisabled]}
          onPress={handleRegister}
          disabled={loading}
          activeOpacity={0.8}
        >
          {loading ? (
            <ActivityIndicator size="small" color="#fff" />
          ) : (
            <Text style={styles.buttonText}>Registrarme</Text>
          )}
        </TouchableOpacity>

        {/* Link a login */}
        <View style={styles.linkContainer}>
          <Text style={styles.linkText}>¿Ya tienes cuenta? </Text>
          <TouchableOpacity
            onPress={() => navigation.navigate("Login")}
            disabled={loading}
          >
            <Text style={styles.linkHighlight}>Inicia sesión</Text>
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
    marginBottom: 12,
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
    marginTop: 3,
  },
  button: {
    backgroundColor: "#0E8C3F",
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 14,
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
    marginTop: 14,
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


