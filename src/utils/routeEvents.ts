// src/utils/routeEvents.ts

type RouteCompletedCallback = () => void;

const callbacks: Set<RouteCompletedCallback> = new Set();

/**
 * 📢 Emitir evento cuando se completa una ruta
 */
export function emitRouteCompleted() {
  console.log("📢 Emitiendo evento: ruta completada");
  callbacks.forEach(callback => {
    try {
      callback();
    } catch (error) {
      console.error("❌ Error en callback:", error);
    }
  });
}

/**
 * 👂 Escuchar cuando se completa una ruta
 */
export function onRouteCompleted(callback: RouteCompletedCallback) {
  console.log("👂 Escuchador registrado para ruta completada");
  callbacks.add(callback);
  
  // Retornar función para desuscribirse
  return () => {
    console.log("🔕 Escuchador removido");
    callbacks.delete(callback);
  };
}