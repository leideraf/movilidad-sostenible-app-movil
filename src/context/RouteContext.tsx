// src/context/RouteContext.tsx
import React, { createContext, useContext, useState } from "react";

interface RouteContextType {
  lastRouteUpdated: boolean;
  refreshLastRoute: () => void;
}

const RouteContext = createContext<RouteContextType | undefined>(undefined);

export function RouteProvider({ children }: { children: React.ReactNode }) {
  const [lastRouteUpdated, setLastRouteUpdated] = useState(false);

  const refreshLastRoute = () => {
    // Cambia el valor para que los componentes que lo escuchan se actualicen
    setLastRouteUpdated((prev) => !prev);
  };

  return (
    <RouteContext.Provider value={{ lastRouteUpdated, refreshLastRoute }}>
      {children}
    </RouteContext.Provider>
  );
}

export function useRouteUpdate() {
  const ctx = useContext(RouteContext);
  if (!ctx)
    throw new Error("useRouteUpdate debe usarse dentro de RouteProvider");
  return ctx;
}
