import apiClient from "./axios/axios";

export interface CultivoItem {
  id: string;
  fkCultivosXVariedadId: string;
  fkZonaId: string;
  cultivoXVariedad?: {
    id: string;
    cultivo?: {
      id: string;
      estado?: number;
      siembra?: string;
    };
    variedad?: {
      id: string;
      nombre: string;
      fkTipoCultivoId: string;
      tipoCultivo?: {
        nombre: string;
      };
    };
  };
  zona?: {
    id: string;
    nombre: string;
  };
}

export interface SearchCultivoDto {
  buscar?: string;
  buscar_cultivo?: string;
  fecha_inicio?: string;
  fecha_fin?: string;
  buscar_ficha?: string;
  estado_cultivo?: number;
}

export const cultivosService = {
  getAll: async (): Promise<CultivoItem[]> => {
    try {
      const response = await apiClient.get("/cultivos-variedad-x-zona");
      return response.data;
    } catch (error) {
      console.error("Error fetching cultivos:", error);
      throw error;
    }
  },

  search: async (filters: SearchCultivoDto): Promise<CultivoItem[]> => {
    try {
      const response = await apiClient.post("/cultivos-variedad-x-zona/search", filters);
      return response.data;
    } catch (error) {
      console.error("Error searching cultivos:", error);
      throw error;
    }
  },

  getById: async (id: string): Promise<CultivoItem> => {
    try {
      const response = await apiClient.get(`/cultivos-variedad-x-zona/${id}`);
      return response.data;
    } catch (error) {
      console.error("Error fetching cultivo:", error);
      throw error;
    }
  },

  exportAll: async (): Promise<Blob> => {
    try {
      const response = await apiClient.get('/cultivos-variedad-x-zona/export', {
        responseType: 'blob',
      });
      return response.data;
    } catch (error) {
      console.error("Error exporting cultivos:", error);
      throw error;
    }
  },

  exportFiltered: async (filters: SearchCultivoDto): Promise<Blob> => {
    try {
      const response = await apiClient.post('/cultivos-variedad-x-zona/export', filters, {
        responseType: 'blob',
      });
      return response.data;
    } catch (error) {
      console.error("Error exporting filtered cultivos:", error);
      throw error;
    }
  },
};