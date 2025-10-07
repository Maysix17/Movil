import apiClient from "./axios/axios";

export const recoverPassword = async (email: string): Promise<any> => {
  try {
    const response = await apiClient.post("/auth/forgot-password", { email });
    return response.data;
  } catch (error) {
    console.error("Error en recuperación de contraseña:", error);
    throw error;
  }
};

export const resetPassword = async (token: string, newPassword: string, repetPassword: string): Promise<any> => {
  try {
    const response = await apiClient.patch(`/auth/reset-password?token=${token}`, { newPassword, repetPassword });
    return response.data;
  } catch (error) {
    console.error("Error en restablecimiento de contraseña:", error);
    throw error;
  }
};
