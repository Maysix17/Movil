import apiClient from "./axios/axios";

export interface SensorItem {
  id: string;
  nombre: string;
  coorX: number;
  coorY: number;
  rangoMinimo?: number;
  rangoMaximo?: number;
  img: string;
  estado: number;
  fechaInstalacion: string;
  fechaUltimoMantenimiento?: string;
  fkTipoSensorId: number;
  fkZonaId?: number;
  tipoSensor?: {
    id: number;
    nombre: string;
    descripcion?: string;
  };
  zona?: {
    id: number;
    nombre: string;
  };
}

export const sensorService = {
  getAll: async (): Promise<SensorItem[]> => {
    try {
      const response = await apiClient.get("/sensor");
      return response.data;
    } catch (error) {
      console.error("Error fetching sensors:", error);
      throw error;
    }
  },

  getById: async (id: string): Promise<SensorItem> => {
    try {
      const response = await apiClient.get(`/sensor/${id}`);
      return response.data;
    } catch (error) {
      console.error("Error fetching sensor:", error);
      throw error;
    }
  },

  create: async (data: Partial<SensorItem>): Promise<SensorItem> => {
    try {
      const response = await apiClient.post("/sensor", data);
      return response.data;
    } catch (error) {
      console.error("Error creating sensor:", error);
      throw error;
    }
  },

  update: async (id: string, data: Partial<SensorItem>): Promise<SensorItem> => {
    try {
      const response = await apiClient.patch(`/sensor/${id}`, data);
      return response.data;
    } catch (error) {
      console.error("Error updating sensor:", error);
      throw error;
    }
  },

  delete: async (id: string): Promise<void> => {
    try {
      await apiClient.delete(`/sensor/${id}`);
    } catch (error) {
      console.error("Error deleting sensor:", error);
      throw error;
    }
  },
};