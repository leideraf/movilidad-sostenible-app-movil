// src/components/BannerMobile.tsx
import React, { useState, useCallback } from "react";
import { View, Image, StyleSheet, Dimensions, ActivityIndicator } from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import { listarBanners, Banner } from "../../services/bannerService";

const { width } = Dimensions.get("window");

interface BannerMobileProps {
  onBannerChange?: (titulo: string) => void;
}

const BannerMobile: React.FC<BannerMobileProps> = ({ onBannerChange }) => {
  const [banner, setBanner] = useState<Banner | null>(null);
  const [loading, setLoading] = useState(true);

  // 🔁 Se ejecuta cada vez que la pantalla gana foco
  useFocusEffect(
    useCallback(() => {
      const fetchBanner = async () => {
        setLoading(true);
        const data = await listarBanners();
        if (data.length > 0) {
          setBanner(data[0]);
          onBannerChange?.(data[0].titulo);
        }
        setLoading(false);
      };
      fetchBanner();
    }, [onBannerChange])
  );

  if (loading) {
    return (
      <View style={styles.loaderContainer}>
        <ActivityIndicator size="large" color="#0EA13F" />
      </View>
    );
  }

  if (!banner) return null;

  return (
    <View style={styles.container}>
      <Image
        source={{ uri: banner.imagen_url }}
        style={styles.image}
        resizeMode="cover"
      />
    </View>
  );
};

export default BannerMobile;

const styles = StyleSheet.create({
  container: {
    width: width * 0.95,
    height: 220,
    borderRadius: 15,
    overflow: "hidden",
    alignSelf: "center",
    marginVertical: 15,
    backgroundColor: "#ccc",
    elevation: 5,
  },
  image: {
    width: "100%",
    height: "100%",
  },
  loaderContainer: {
    alignItems: "center",
    justifyContent: "center",
    height: 200,
  },
});


