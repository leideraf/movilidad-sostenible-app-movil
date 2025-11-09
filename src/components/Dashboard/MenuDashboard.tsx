// src/components/dashboard/MenuDashboard.tsx
import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

type MenuOption = "distancia" | "tiempo" | "co2" | "puntos";

interface Props {
  onSelect: (option: MenuOption) => void;
}

export default function MenuDashboard({ onSelect }: Props) {
  const [selected, setSelected] = useState<MenuOption>("distancia");

  const menuItems = [
    { key: "distancia", label: "Distancia" },
    { key: "tiempo", label: "Tiempo" },
    { key: "co2", label: "Co₂ ahorrado" },
    { key: "puntos", label: "Puntos" },
  ] as const;

  const handleSelect = (option: MenuOption) => {
    setSelected(option);
    onSelect(option);
  };

  return (
    <View style={styles.container}>
      {menuItems.map((item) => (
        <TouchableOpacity
          key={item.key}
          style={[
            styles.button,
            selected === item.key && styles.buttonActive,
          ]}
          onPress={() => handleSelect(item.key)}
          activeOpacity={0.8}
        >
          <Text
            style={[
              styles.label,
              selected === item.key && styles.labelActive,
            ]}
          >
            {item.label}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#ffffff",
    borderRadius: 16,
    marginHorizontal: 20,
    paddingVertical: 6,
    paddingHorizontal: 10,
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
  },
  button: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 10,
    marginHorizontal: 4,
    borderRadius: 12,
  },
  buttonActive: {
    backgroundColor: "#44A449", // verde sostenible
  },
  label: {
    color: "#44A449",
    fontSize: 13,
    fontWeight: "600",
  },
  labelActive: {
    color: "#fff",
    fontWeight: "700",
  },
});
