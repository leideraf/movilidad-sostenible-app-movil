// src/utils/routeStorage.ts
// Este archivo ahora SOLO gestiona datos en memoria
// NO guarda nada en AsyncStorage

export interface RouteData {
  id: number;
  transport: string;
  startTime: string;
  startLocation: { lat: number; lng: number };
  endTime?: string;
  date?: string;
  distance?: string;
  duration?: string;
}

// Listeners para cuando se guarda una ruta
const routeListeners = new Set<() => void>();

export function subscribeToRouteChanges(callback: () => void) {
  routeListeners.add(callback);
  return () => routeListeners.delete(callback);
}

function notifyRouteChanged() {
  routeListeners.forEach(callback => callback());
}

/**
 * 💾 NOTA: Ya NO guardamos en AsyncStorage
 * Las rutas se guardan directamente en el backend desde routeController
 */

export async function saveRoute(route: RouteData): Promise<void> {
  // Este método se mantiene por compatibilidad pero ya no hace nada
  console.log("ℹ️ saveRoute: Las rutas se guardan directamente en el backend");
  notifyRouteChanged();
}

/**
 * 📖 Obtiene rutas (solo retorna un array vacío)
 * Las rutas reales vienen del backend a través de routeService
 */
export async function getRoutes(): Promise<RouteData[]> {
  return [];
}

/**
 * 🗑️ Limpia rutas (ya no necesario, pero se mantiene por compatibilidad)
 */
export async function clearCurrentRoute(): Promise<void> {
  console.log("ℹ️ clearCurrentRoute: Las rutas se gestionan en el backend");
}