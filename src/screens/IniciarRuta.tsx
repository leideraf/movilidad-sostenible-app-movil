// src/screens/IniciarRuta.tsx
import React, { useState } from "react";
import { View, ScrollView, StyleSheet, SafeAreaView } from "react-native";
import PageHeader from "../components/PageHeader";
import MapView from "../components/IniciarRuta/MapView";
import ActivitySelector from "../components/IniciarRuta/ActivitySelector";
import RouteController from "../components/IniciarRuta/RouteController";
import RouteHistory from "../components/IniciarRuta/RouteHistory";

export default function IniciarRutaScreen() {
  const [selectedTransport, setSelectedTransport] = useState<number | null>(null);

  const handleSelectTransport = (transportId: number | null) => {
    setSelectedTransport(transportId);
    console.log("📍 Transporte seleccionado (id):", transportId);
  };

  return (
    <SafeAreaView style={styles.safeContainer}>
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.contentContainer}
      >
        <PageHeader
          title="Iniciar Ruta"
          phrase="Muévete con energía limpia, avanza hacia un futuro más verde"
        />

        <View style={styles.cardSection}>
          <ActivitySelector onSelectTransport={handleSelectTransport} />
        </View>

        <View style={styles.cardSection}>
          <RouteController selectedTransport={selectedTransport ?? 0} />
        </View>

        <View style={styles.cardSection}>
          <RouteHistory />
        </View>

        <View style={styles.mapSection}>
          <MapView />
        </View>

        <View style={styles.bottomSpacer} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeContainer: {
    flex: 1,
    backgroundColor: "#f3f4f6",
  },
  scrollView: {
    flex: 1,
  },
  contentContainer: {
    paddingBottom: 40,
  },
  cardSection: {
    backgroundColor: "#ffffff",
    borderRadius: 12,
    marginHorizontal: 16,
    marginVertical: 10,
    paddingVertical: 12,
    paddingHorizontal: 10,
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  mapSection: {
    marginTop: 16,
    marginHorizontal: 16,
    borderRadius: 12,
    overflow: "hidden",
    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 3,
    shadowOffset: { width: 0, height: 2 },
  },
  bottomSpacer: {
    height: 30,
  },
});
