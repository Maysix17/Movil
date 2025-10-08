import apiClient from "./axios/axios";

export interface ActividadItem {
  id: string;
  nombre: string;
  descripcion: string;
  fechaInicio: string;
  fechaFin?: string;
  estado?: string;
  imgUrl: string;
  fkCultivoVariedadZonaId: string;
  cultivoVariedadZona?: {
    id: string;
    zona?: {
      nombre: string;
    };
    cultivoXVariedad?: {
      variedad?: {
        nombre: string;
      };
    };
  };
}

export const actividadesService = {
  getAll: async (): Promise<ActividadItem[]> => {
    try {
      const response = await apiClient.get("/actividades");
      return response.data;
    } catch (error) {
      console.error("Error fetching actividades:", error);
      throw error;
    }
  },

  getById: async (id: string): Promise<ActividadItem> => {
    try {
      const response = await apiClient.get(`/actividades/${id}`);
      return response.data;
    } catch (error) {
      console.error("Error fetching actividad:", error);
      throw error;
    }
  },

  create: async (data: FormData): Promise<ActividadItem> => {
    try {
      const response = await apiClient.post("/actividades", data, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      return response.data;
    } catch (error) {
      console.error("Error creating actividad:", error);
      throw error;
    }
  },

  update: async (id: string, data: Partial<ActividadItem>): Promise<ActividadItem> => {
    try {
      const response = await apiClient.patch(`/actividades/${id}`, data);
      return response.data;
    } catch (error) {
      console.error("Error updating actividad:", error);
      throw error;
    }
  },

  delete: async (id: string): Promise<void> => {
    try {
      await apiClient.delete(`/actividades/${id}`);
    } catch (error) {
      console.error("Error deleting actividad:", error);
      throw error;
    }
  },
};