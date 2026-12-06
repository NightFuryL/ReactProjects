import api from "@/shared/api/client";

import type { Assignment } from "../model/types";

export const assignmentsApi = {
  getAll: async (): Promise<Assignment[]> => {
    const response = await api.get<Assignment[]>("/api/assignments");
    return response.data;
  },

  toggleStatus: async (id: string) => {
    const response = await api.patch(`/api/assignments/${id}/toggle-status`);
    return response.data;
  },

  markCompleted: async (id: string) => {
    const response = await api.patch(`/api/assignments/${id}`, {
      status: "Здано",
    });
    return response.data;
  },
};
