import React, { useState, useEffect } from "react";
import { View, Text, StyleSheet, TouchableOpacity, Alert } from "react-native";
import { startRoute, stopRoute, type RouteData } from "../../utils/routeController";
import { startTracing, stopTracing, clearTracePath } from "../../utils/routeTracer";
import { resetMap, finalizeMapRoute } from "../IniciarRuta/MapView";
import { emitRouteCompleted } from "../../utils/routeEvents"; // 🆕 importa el evento

interface RouteControllerProps {
  selectedTransport: number | null;
}

export default function RouteController({ selectedTransport }: RouteControllerProps) {
  const [isTracking, setIsTracking] = useState(false);
  const [currentRoute, setCurrentRoute] = useState<RouteData | null>(null);
  const [time, setTime] = useState(0);
  const [distanceKm, setDistanceKm] = useState(0);
  const [showClearButton, setShowClearButton] = useState(false);

  useEffect(() => {
    let timer: ReturnType<typeof setInterval>;
    if (isTracking) timer = setInterval(() => setTime((t) => t + 1), 1000);
    return () => clearInterval(timer);
  }, [isTracking]);

  const formatTime = (s: number) => {
    const h = String(Math.floor(s / 3600)).padStart(2, "0");
    const m = String(Math.floor((s % 3600) / 60)).padStart(2, "0");
    const sec = String(s % 60).padStart(2, "0");
    return `${h}:${m}:${sec}`;
  };

  const handleStartRoute = async () => {
    if (!selectedTransport) {
      Alert.alert("Error", "Selecciona un medio de transporte");
      return;
    }

    clearTracePath();
    setShowClearButton(false);

    const route = await startRoute(String(selectedTransport));
    if (!route) return;

    startTracing(String(selectedTransport), (km) => setDistanceKm(km || 0));
    setCurrentRoute(route);
    setTime(0);
    setDistanceKm(0);
    setIsTracking(true);
  };

  const handleStopRoute = async () => {
    const result = stopTracing();
    const tracedKm = result?.distanceKm || 0;

    if (currentRoute) {
      await stopRoute(currentRoute, tracedKm);
    }

    // 🟥 Mostrar marcador de fin
    if (finalizeMapRoute) finalizeMapRoute();

    // 🟢 Emitir evento global de ruta finalizada
    emitRouteCompleted();

    setIsTracking(false);
    setCurrentRoute(null);
    setTime(0);
    setDistanceKm(0);
    setShowClearButton(true);
  };

  const handleClearRoute = () => {
    clearTracePath();
    if (resetMap) resetMap();
    Alert.alert("Trayecto borrado", "El mapa se ha limpiado correctamente 🧹");
    setShowClearButton(false);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        {isTracking ? "Ruta en curso 🛣️" : "Listo para iniciar 🚴‍♂️"}
      </Text>
      <Text style={styles.time}>{formatTime(time)}</Text>

      {!isTracking ? (
        <TouchableOpacity
          onPress={handleStartRoute}
          style={[styles.button, styles.startButton]}
        >
          <Text style={styles.buttonText}>Iniciar ruta</Text>
        </TouchableOpacity>
      ) : (
        <TouchableOpacity
          onPress={handleStopRoute}
          style={[styles.button, styles.stopButton]}
        >
          <Text style={styles.buttonText}>Finalizar ruta</Text>
        </TouchableOpacity>
      )}

      {showClearButton && !isTracking && (
        <TouchableOpacity
          onPress={handleClearRoute}
          style={[styles.button, styles.clearButton]}
        >
          <Text style={styles.buttonText}>Borrar trayecto</Text>
        </TouchableOpacity>
      )}

      {isTracking && (
        <View style={styles.statsContainer}>
          <Text style={styles.statsText}>
            Distancia: {distanceKm.toFixed(2)} km
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    paddingVertical: 30,
    backgroundColor: "#fff",
    margin: 12,
    borderRadius: 12,
    elevation: 3,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 16,
  },
  time: {
    fontSize: 42,
    fontWeight: "600",
    color: "#10b981",
    marginBottom: 20,
  },
  button: {
    paddingHorizontal: 32,
    paddingVertical: 14,
    borderRadius: 50,
    marginVertical: 5,
  },
  startButton: {
    backgroundColor: "#10b981",
  },
  stopButton: {
    backgroundColor: "#ef4444",
  },
  clearButton: {
    backgroundColor: "#6b7280",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },
  statsContainer: {
    marginTop: 16,
  },
  statsText: {
    fontWeight: "600",
    color: "#10b981",
  },
});



