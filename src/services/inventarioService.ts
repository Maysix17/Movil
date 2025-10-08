import apiClient from "./axios/axios";

export interface InventarioItem {
  id: string;
  nombre: string;
  descripcion?: string;
  stock: number;
  precio: number;
  capacidadUnidad?: number;
  fechaVencimiento?: string;
  imgUrl: string;
  fkCategoriaId?: string;
  fkBodegaId?: string;
  categoria?: {
    id: string;
    nombre: string;
    tipoUnidad?: {
      simbolo: string;
    };
  };
  bodega?: {
    id: string;
    nombre: string;
    numero: string;
  };
}

export const inventarioService = {
  getAll: async (): Promise<InventarioItem[]> => {
    try {
      const response = await apiClient.get("/inventario");
      return response.data;
    } catch (error) {
      console.error("Error fetching inventory:", error);
      throw error;
    }
  },

  getById: async (id: string): Promise<InventarioItem> => {
    try {
      const response = await apiClient.get(`/inventario/${id}`);
      return response.data;
    } catch (error) {
      console.error("Error fetching inventory item:", error);
      throw error;
    }
  },

  create: async (data: FormData): Promise<InventarioItem> => {
    try {
      const response = await apiClient.post("/inventario", data, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      return response.data;
    } catch (error) {
      console.error("Error creating inventory item:", error);
      throw error;
    }
  },

  update: async (id: string, data: FormData): Promise<InventarioItem> => {
    try {
      const response = await apiClient.put(`/inventario/${id}`, data, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      return response.data;
    } catch (error) {
      console.error("Error updating inventory item:", error);
      throw error;
    }
  },

  delete: async (id: string): Promise<void> => {
    try {
      await apiClient.delete(`/inventario/${id}`);
    } catch (error) {
      console.error("Error deleting inventory item:", error);
      throw error;
    }
  },
};