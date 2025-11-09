import React from "react";
import { View, Text, Image, StyleSheet } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import UserAvatar from "./UserAvatar";

interface HeaderMovilidadProps {
  userName?: string;
  onUserPress?: () => void;
}

export default function HeaderMovilidad({
  userName = "Usuario",
  onUserPress,
}: HeaderMovilidadProps) {
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[
        styles.headerContainer,
        { paddingTop: insets.top + 6 },
      ]}
    >
      {/* 🔹 Logo y texto del proyecto */}
      <View style={styles.leftSection}>
        <Image
          source={require("../../assets/icons/logo.png")}
          style={styles.logo}
          resizeMode="contain"
        />
        <Text style={styles.projectName}>
          Movilidad{"\n"}Sostenible
        </Text>
      </View>

      {/* 🔹 Usuario */}
      <View style={styles.rightSection}>
        <Text style={styles.userName}>{userName}</Text>
        <UserAvatar userName={userName} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  headerContainer: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#ACF4C8", // ✅ nuevo color
    paddingHorizontal: 16,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderColor: "#A7E09D",
    elevation: 2,
  },
  leftSection: {
    flexDirection: "row",
    alignItems: "center",
  },
  logo: {
    width: 40,
    height: 40,
    marginRight: 8,
  },
  projectName: {
    fontSize: 15,
    fontWeight: "700",
    color: "#0E8C3F",
    lineHeight: 18, // ✅ da mejor espaciado entre las dos líneas
  },
  rightSection: {
    flexDirection: "row",
    alignItems: "center",
  },
  userName: {
  fontSize: 14,
  fontWeight: "500",
  color: "#0E8C3F",
  marginRight: 10, // ✅ separa el texto del icono verde
},
});


