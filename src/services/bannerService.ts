// src/services/bannerService.ts
import API from "../config/apiConfig";

export interface Banner {
  id: number;
  titulo: string;
  imagen_url: string;
  fecha_publicacion: string;
}

/**
 * 📋 Listar todos los banners (público)
 */
export const listarBanners = async (): Promise<Banner[]> => {
  try {
    const response = await API.get("/banners/listar");
    return response.data.data || [];
  } catch (error) {
    console.error("❌ Error al listar banners:", error);
    return [];
  }
};
