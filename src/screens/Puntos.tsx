import React from "react";
import { View, Text, StyleSheet } from "react-native";
import PageHeader from "../components/PageHeader";

export default function PuntosScreen() {
  return (
    <View style={styles.container}>
      <PageHeader
        title="Puntos"
        phrase="Tus recorridos se convierten en recompensas para el planeta"
      />
      {/* Aquí iría el resto del contenido */}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
});
