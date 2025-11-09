import * as Location from "expo-location";
import { Alert } from "react-native";
import NetInfo from "@react-native-community/netinfo";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { emitRouteCompleted } from "./routeEvents";
import { routeCreatorService } from "../services/routeCreatorService";

interface StartLocationCoords {
  lat: number;
  lng: number;
}

export interface RouteData {
  id: number;
  transport: string;
  startTime: string;
  startLocation: StartLocationCoords;
  endTime?: string;
  date?: string;
  distance?: string;
  duration?: string;
}

/**
 * 🚀 Inicia una nueva ruta
 */
export async function startRoute(selectedTransport: string): Promise<RouteData | null> {
  if (!selectedTransport) {
    Alert.alert(
      "Transporte no seleccionado",
      "Por favor selecciona caminar o bicicleta antes de iniciar la ruta."
    );
    return null;
  }

  try {
    const position = await Location.getCurrentPositionAsync({
      accuracy: Location.Accuracy.High,
    });

    const { latitude, longitude } = position.coords;

    Alert.alert("Ruta iniciada 🚴‍♂️", `Transporte: ${selectedTransport}`);

    return {
      id: Date.now(),
      transport: selectedTransport,
      startTime: new Date().toISOString(),
      startLocation: { lat: latitude, lng: longitude },
    };
  } catch (err) {
    console.error("❌ Error al obtener ubicación:", err);
    Alert.alert(
      "Ubicación no disponible",
      "No se pudo obtener tu posición actual. Verifica que la ubicación esté activada."
    );
    return null;
  }
}

/**
 * 🏁 Finaliza la ruta y la envía al backend
 */
export async function stopRoute(currentRoute: RouteData | null, distanceKm: number = 0): Promise<void> {
  if (!currentRoute) return;

  try {
    const endTime = new Date().toISOString();

    // Calcular duración (minutos)
    const durationMs = new Date(endTime).getTime() - new Date(currentRoute.startTime).getTime();
    let durationMinutes = Math.round(durationMs / 60000);
    if (durationMinutes < 1) durationMinutes = 1;
    console.log("📊 Duración calculada:", durationMinutes, "minutos");

    // 📅 Fecha y hora (formato correcto para backend)
    const now = new Date();
    const formattedDate = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(
      now.getDate()
    ).padStart(2, "0")}`;
    const formattedTime = `${String(now.getHours()).padStart(2, "0")}:${String(
      now.getMinutes()
    ).padStart(2, "0")}`;

    // 📏 Distancia mínima 0.1 km
    const finalDistance = parseFloat(distanceKm.toFixed(2)) || 0.1;

    // 📦 Datos a enviar al backend
    const dataToSend = {
      fecha: formattedDate, // ✅ "YYYY-MM-DD"
      hora: formattedTime, // ✅ "HH:MM"
      transporte: Number(currentRoute.transport), // ✅ convertir a número
      tiempo: durationMinutes,
      distancia: finalDistance,
    };

    console.log("📡 Enviando ruta al backend:", dataToSend);

    // 🌐 Verificar conexión
    const state = await NetInfo.fetch();
    if (!state.isConnected) {
      console.log("⚠️ Sin conexión. No se puede enviar la ruta.");
      Alert.alert("Sin conexión", "No se pudo guardar la ruta. Verifica tu conexión a internet.");
      return;
    }

    // ✅ Enviar ruta al backend
    try {
      await routeCreatorService.createRoute(dataToSend);
      console.log("✅ Ruta enviada correctamente al backend");

      // 🔔 Actualizar historial
      emitRouteCompleted();

      Alert.alert(
        "Ruta guardada ✅",
        `Transporte: ${currentRoute.transport}\nDistancia: ${finalDistance} km\nTiempo: ${durationMinutes} min`
      );
    } catch (error) {
      console.error("❌ Error al enviar ruta al backend:", error);
      Alert.alert("Error", "No se pudo guardar la ruta. Intenta más tarde.");
    }
  } catch (error) {
    console.error("❌ Error crítico en stopRoute:", error);
    Alert.alert("Error", "No se pudo finalizar la ruta correctamente");
  }
}

