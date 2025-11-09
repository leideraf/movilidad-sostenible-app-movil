import React, { useEffect, useRef, useState } from "react";
import { View, Text, StyleSheet, ActivityIndicator } from "react-native";
import MapViewLibrary, { Marker, Polyline } from "react-native-maps";
import * as Location from "expo-location";
import { initTracer, registerPointCallback } from "../../utils/routeTracer";
import CompassControl from "./CompassControl";

interface Coordinates {
  latitude: number;
  longitude: number;
}

interface RoutePoint {
  lat: number;
  lng: number;
}

// ✅ Funciones públicas
export let resetMap: (() => void) | null = null;
export let finalizeMapRoute: (() => void) | null = null;

export default function MapView() {
  const mapRef = useRef<MapViewLibrary>(null);
  const [userLocation, setUserLocation] = useState<Coordinates | null>(null);
  const [routePath, setRoutePath] = useState<RoutePoint[]>([]);
  const [startMarker, setStartMarker] = useState<RoutePoint | null>(null);
  const [endMarker, setEndMarker] = useState<RoutePoint | null>(null);
  const [isReady, setIsReady] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // 🧭 Trazado en tiempo real
  useEffect(() => {
    registerPointCallback((point: RoutePoint) => {
      setRoutePath((prev) => {
        const updated = [...prev, point];
        return updated;
      });

      if (mapRef.current) {
        mapRef.current.animateToRegion(
          {
            latitude: point.lat,
            longitude: point.lng,
            latitudeDelta: 0.01,
            longitudeDelta: 0.01,
          },
          400
        );
      }

      if (!startMarker) setStartMarker(point);
    });
  }, [startMarker]);

  // 📍 Inicializar ubicación
  useEffect(() => {
    const init = async () => {
      try {
        const { status } = await Location.requestForegroundPermissionsAsync();
        if (status !== "granted") {
          setError("Permiso de ubicación denegado");
          return;
        }

        const location = await Location.getCurrentPositionAsync({
          accuracy: Location.Accuracy.High,
        });

        setUserLocation({
          latitude: location.coords.latitude,
          longitude: location.coords.longitude,
        });

        initTracer();
        setIsReady(true);
      } catch (err) {
        console.error("❌ Error al iniciar mapa:", err);
        setError("Error al cargar mapa");
      }
    };

    init();
  }, []);

  // 🔄 Reiniciar mapa (desde RouteController)
  useEffect(() => {
    resetMap = () => {
      setRoutePath([]);
      setStartMarker(null);
      setEndMarker(null);
      console.log("🧹 Mapa reiniciado");
    };
    return () => {
      resetMap = null;
    };
  }, []);

  // 🏁 Mostrar fin de ruta (desde RouteController)
  useEffect(() => {
    finalizeMapRoute = () => {
      console.log("🏁 Finalizando ruta...");
      if (routePath.length > 0) {
        const lastPoint = routePath[routePath.length - 1];
        console.log("📍 Punto final:", lastPoint);
        setEndMarker({
          lat: lastPoint.lat + Math.random() * 0.00001, // 👈 Fuerza re-render
          lng: lastPoint.lng + Math.random() * 0.00001,
        });

        if (mapRef.current) {
          mapRef.current.animateToRegion(
            {
              latitude: lastPoint.lat,
              longitude: lastPoint.lng,
              latitudeDelta: 0.005,
              longitudeDelta: 0.005,
            },
            800
          );
        }
      } else {
        console.warn("⚠️ No hay puntos para marcar el fin de ruta");
      }
    };

    return () => {
      finalizeMapRoute = null;
    };
  }, [routePath]);

  if (!isReady || !userLocation) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#10b981" />
        <Text style={styles.loadingText}>Cargando mapa...</Text>
        {error && <Text style={styles.errorText}>{error}</Text>}
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <MapViewLibrary
        ref={mapRef}
        style={styles.map}
        showsUserLocation
        initialRegion={{
          latitude: userLocation.latitude,
          longitude: userLocation.longitude,
          latitudeDelta: 0.01,
          longitudeDelta: 0.01,
        }}
      >
        {/* 🔵 Línea del recorrido */}
        {routePath.length > 1 && (
          <Polyline
            coordinates={routePath.map((p) => ({
              latitude: p.lat,
              longitude: p.lng,
            }))}
            strokeColor="#007AFF"
            strokeWidth={5}
          />
        )}

        {/* 🟩 Inicio */}
        {startMarker && (
          <Marker
            coordinate={{
              latitude: startMarker.lat,
              longitude: startMarker.lng,
            }}
            title="Inicio de ruta"
            pinColor="#10b981"
          />
        )}

        {/* 🟥 Fin (solo al terminar) */}
        {endMarker && (
          <Marker
            coordinate={{
              latitude: endMarker.lat,
              longitude: endMarker.lng,
            }}
            title="Fin de ruta"
            pinColor="#ef4444"
          />
        )}
      </MapViewLibrary>

      <View style={styles.statusBadge}>
        <Text style={styles.statusText}>🗺️ Mapa activo</Text>
      </View>

      <CompassControl />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    height: 420,
    borderRadius: 12,
    overflow: "hidden",
  },
  map: {
    width: "100%",
    height: "100%",
  },
  loadingText: {
    marginTop: 12,
    textAlign: "center",
    color: "#1f2937",
    fontWeight: "600",
  },
  errorText: {
    color: "#ef4444",
    marginTop: 8,
  },
  statusBadge: {
    position: "absolute",
    top: 12,
    left: 12,
    backgroundColor: "#10b981",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  statusText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 12,
  },
});






