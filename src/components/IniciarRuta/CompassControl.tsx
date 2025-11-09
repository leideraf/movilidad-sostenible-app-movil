import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
} from "react-native";
import * as Location from "expo-location";

/**
 * 🧭 Brújula estilo Google Maps
 * - Gira según la orientación del dispositivo
 * - Muestra el norte con una flecha negra
 */
export default function CompassControl() {
  const [heading, setHeading] = useState<number>(0);

  useEffect(() => {
    let subscription: any;

    const initializeCompass = async () => {
      try {
        // Solicitar permisos de ubicación (necesario para heading)
        const { status } = await Location.requestForegroundPermissionsAsync();
        if (status !== "granted") {
          console.warn("Permiso de ubicación necesario para brújula");
          return;
        }

        // Usar watchHeadingAsync para obtener la orientación del dispositivo
        subscription = await Location.watchHeadingAsync((headingData) => {
          setHeading(headingData.trueHeading);
        });
      } catch (e) {
        console.warn("Error al inicializar brújula:", e);
      }
    };

    initializeCompass();

    return () => {
      if (subscription) {
        subscription.remove();
      }
    };
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.compass}>
        <View
          style={[
            styles.arrow,
            { transform: [{ rotate: `${heading}deg` }] },
          ]}
        >
          <View style={styles.arrowHead} />
        </View>
        <Text style={styles.northLabel}>N</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    bottom: 16,
    right: 16,
    zIndex: 100,
  },
  compass: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: "#ffffff",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  arrow: {
    width: 24,
    height: 24,
    alignItems: "center",
    justifyContent: "center",
  },
  arrowHead: {
    width: 0,
    height: 0,
    borderLeftWidth: 6,
    borderRightWidth: 6,
    borderBottomWidth: 14,
    borderLeftColor: "transparent",
    borderRightColor: "transparent",
    borderBottomColor: "#000000",
  },
  northLabel: {
    position: "absolute",
    top: 4,
    fontSize: 12,
    fontWeight: "bold",
    color: "#000000",
  },
});