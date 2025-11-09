import React from "react";
import { View, Text, StyleSheet } from "react-native";

interface PageHeaderProps {
  phrase: string;
  title: string;
}

export default function PageHeader({ phrase, title }: PageHeaderProps) {
  return (
    <View style={styles.container}>
      {/* 🔹 Barra blanca con el nombre de la página */}
      <View style={styles.titleBar}>
        <Text style={styles.title}>{title}</Text>
      </View>

      {/* 🔹 Frase motivacional debajo */}
      <Text style={styles.phrase}>{phrase}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    backgroundColor: "#ACF4C8", // Fondo verde claro
    alignItems: "center",
    paddingBottom: 14,
  },
  titleBar: {
    width: "100%",
    backgroundColor: "#FFFFFF", // 🔹 barra blanca
    paddingVertical: 6,
    alignItems: "center",
    borderBottomColor: "#E0E0E0",
    borderBottomWidth: 0.5, // línea sutil debajo de la barra
  },
  title: {
    fontSize: 16,
    fontWeight: "700",
    color: "#0E8C3F", // verde oscuro
  },
  phrase: {
    marginTop: 8,
    fontSize: 15,
    color: "#0E8C3F",  //0E8C3F
    fontWeight: "600",
    textAlign: "center",
    paddingHorizontal: 20,
    lineHeight: 20,
  },
});

