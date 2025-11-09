import * as Location from "expo-location";
import { calculateDistance } from "./distanceCalculator";
import { getTransportProfile, TransportProfile } from "./transportProfiles";

interface Point {
  lat: number;
  lng: number;
}

interface TracerResult {
  path: Point[];
  distanceKm: number;
}

let locationWatchId: Location.LocationSubscription | null = null;
let currentProfile: TransportProfile | null = null;
let path: Point[] = [];
let totalDistance = 0;
let onDistanceUpdate: ((distance: number) => void) | null = null;
let onAddPoint: ((point: Point) => void) | null = null;
let isFirstFix = true;

/** 🧩 Registra callback para puntos en el mapa */
export function registerPointCallback(callback: (point: Point) => void): void {
  onAddPoint = callback;
  console.log("✅ Callback de puntos registrado con el mapa");
}

/** 🧭 Inicializa el trazador */
export function initTracer(): void {
  path = [];
  totalDistance = 0;
  isFirstFix = true;
  console.log("✅ Trazador inicializado");
}

/** 🧹 Limpia la ruta trazada actual */
export function clearTracePath(): void {
  path = [];
  totalDistance = 0;
  isFirstFix = true;
  console.log("🧹 Ruta anterior limpiada");
}

/** 🚀 Inicia el trazado y cálculo de distancia en tiempo real */
export async function startTracing(
  transport: string,
  onUpdateDistance: (distance: number) => void
): Promise<void> {
  clearTracePath();

  currentProfile = getTransportProfile(transport);
  onDistanceUpdate = onUpdateDistance;

  console.log(`🚀 Iniciando trazado para ${currentProfile.name}`);

  const { status } = await Location.requestForegroundPermissionsAsync();
  if (status !== "granted") {
    console.log("❌ Permiso de ubicación denegado");
    return;
  }

  let lastLocation: Point | null = null;

  locationWatchId = await Location.watchPositionAsync(
    {
      accuracy: Location.Accuracy.Balanced,
      distanceInterval: 1,
      timeInterval: 1500,
    },
    (location) => {
      const { latitude, longitude, accuracy } = location.coords;

      // ✅ accuracy puede ser null: si lo es, lo tratamos como 999 para filtrar
      if ((accuracy ?? 999) > 50) return;

      const newPoint: Point = { lat: latitude, lng: longitude };

      if (isFirstFix) {
        console.log("📍 Primer punto detectado");
        path.push(newPoint);
        lastLocation = newPoint;
        isFirstFix = false;
        if (onAddPoint) onAddPoint(newPoint); // también notificamos el primero
        return;
      }

      if (lastLocation) {
        const deltaKm = calculateDistance(
          lastLocation.lat,
          lastLocation.lng,
          newPoint.lat,
          newPoint.lng
        );

        // 🔹 Ignora vibraciones < 5 cm
        if (deltaKm > 0.00005) {
          totalDistance += deltaKm;
          path.push(newPoint);
          lastLocation = newPoint;

          if (onAddPoint) onAddPoint(newPoint);     // 🔵 cada punto nuevo
          if (onDistanceUpdate) onDistanceUpdate(totalDistance);

          console.log("📏 Distancia acumulada:", totalDistance.toFixed(3), "km");
        }
      }
    }
  );
}

/** 🛑 Detiene el trazado, notifica el último punto y devuelve la ruta */
export function stopTracing(): TracerResult {
  if (locationWatchId) {
    locationWatchId.remove();
    locationWatchId = null;
    console.log("🛑 Trazado detenido");
  }

  // 🏁 Notificar explícitamente el último punto para pintar marcador final
  if (path.length > 0 && onAddPoint) {
    const lastPoint = path[path.length - 1];
    console.log("🏁 Punto final registrado:", lastPoint);
    onAddPoint(lastPoint);
  }

  return { path, distanceKm: totalDistance };
}




