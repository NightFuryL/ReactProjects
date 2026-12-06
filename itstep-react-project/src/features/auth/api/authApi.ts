import api from "@/shared/api/client";
import type { LoginFormValues } from "../model/loginSchema";

export const authApi = {
  getCurrentUser: async () => {
    const response = await api.get("/api/me");
    return response.data;
  },

  login: async (credentials: LoginFormValues) => {
    const response = await api.post("/api/login", credentials);
    return response.data;
  },
};
