/**
 * Perfiles de configuración por tipo de transporte
 * Cada transporte tiene parámetros optimizados para su velocidad
 */

export interface TransportProfile {
  name: string;
  icon: string;
  MAX_GPS_ACCURACY: number;
  MIN_UPDATE_INTERVAL: number;
  MIN_DISTANCE_METERS: number;
  STABILIZATION_POINTS: number;
  MAX_SPEED_MPS: number;
  SMOOTHING_WINDOW: number;
  POLYLINE_COLOR: string;
  POLYLINE_WEIGHT: number;
}

export const TRANSPORT_PROFILES: Record<string, TransportProfile> = {
  caminar: {
    name: "Caminar",
    icon: "🚶‍♂️",
    MAX_GPS_ACCURACY: 35,
    MIN_UPDATE_INTERVAL: 2000,
    MIN_DISTANCE_METERS: 2,
    STABILIZATION_POINTS: 2,
    MAX_SPEED_MPS: 3,
    SMOOTHING_WINDOW: 2,
    POLYLINE_COLOR: "#10B981",
    POLYLINE_WEIGHT: 5,
  },

  bicicleta: {
    name: "Bicicleta",
    icon: "🚴‍♂️",
    MAX_GPS_ACCURACY: 25,
    MIN_UPDATE_INTERVAL: 800,
    MIN_DISTANCE_METERS: 4,
    STABILIZATION_POINTS: 3,
    MAX_SPEED_MPS: 25,
    SMOOTHING_WINDOW: 3,
    POLYLINE_COLOR: "#FF8C00",
    POLYLINE_WEIGHT: 6,
  },
};

export function getTransportProfile(transport: string): TransportProfile {
  const profile = TRANSPORT_PROFILES[transport];

  if (!profile) {
    console.warn(`Transporte "${transport}" no reconocido, usando perfil de caminar`);
    return TRANSPORT_PROFILES.caminar;
  }

  return profile;
}

export function isValidTransport(transport: string): boolean {
  return transport in TRANSPORT_PROFILES;
}