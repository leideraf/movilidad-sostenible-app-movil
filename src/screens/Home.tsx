import React, { useState } from "react";
import { View, StyleSheet, ScrollView } from "react-native";
import PageHeader from "../components/PageHeader";
import BannerMobile from "../components/Home/BannerMobile";

export default function HomeScreen() {
  const [bannerPhrase, setBannerPhrase] = useState<string>(
    "Descubre cómo tus recorridos pueden transformar el planeta"
  );

  return (
    <View style={styles.container}>
      {/* 🔹 Header dinámico con frase del banner */}
      <PageHeader title="Home" phrase={bannerPhrase} />

      {/* 🔹 Contenido desplazable */}
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Imagen del banner */}
        <BannerMobile onBannerChange={(titulo) => setBannerPhrase(titulo)} />

        {/* Aquí puedes agregar otras secciones de la home */}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  scrollContent: {
    paddingBottom: 40,
    alignItems: "center",
    justifyContent: "flex-start",
    backgroundColor: "#FFFFFF",
  },
});




