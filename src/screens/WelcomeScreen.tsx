import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
} from "react-native";

export default function WelcomeScreen({ navigation }: any) {
  return (
    <View style={styles.container}>
      {/* 🔹 Logo principal */}
      <Image
        source={require("../../assets/icons/logo.png")}
        style={styles.logo}
        resizeMode="contain"
      />

      {/* 🔹 Título */}
      <Text style={styles.title}>
        Bienvenido al sistema de{"\n"}movilidad sostenible
      </Text>

      {/* 🔹 Subtítulo */}
      <Text style={styles.subtitle}>
        Aporta al medio ambiente con hábitos saludables
      </Text>

      {/* 🔹 Botones */}
      <View style={styles.buttonsContainer}>
        <TouchableOpacity
          style={styles.loginButton}
          onPress={() => navigation.navigate("Login")}
        >
          <Text style={styles.loginText}>Login</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.registerButton}
          onPress={() => navigation.navigate("Register")}
        >
          <Text style={styles.registerText}>Registrarse</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ACF4C8",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  logo: {
    width: 160,
    height: 160,
    marginBottom: 25,
  },
  title: {
    fontSize: 20,
    fontWeight: "700",
    color: "#0E8C3F",
    textAlign: "center",
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 14,
    color: "#333",
    textAlign: "center",
    marginBottom: 30,
  },
  buttonsContainer: {
    width: "100%",
    alignItems: "center",
  },
  loginButton: {
    backgroundColor: "#0E8C3F",
    width: "60%",
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: "center",
    marginBottom: 10,
  },
  loginText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  registerButton: {
    backgroundColor: "#fff",
    width: "60%",
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#0E8C3F",
  },
  registerText: {
    color: "#0E8C3F",
    fontSize: 16,
    fontWeight: "600",
  },
});
