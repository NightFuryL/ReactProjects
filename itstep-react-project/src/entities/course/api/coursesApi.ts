import api from "@/shared/api/client";
import type { CourseDetails } from "../model/types";

export const courseApi = {
  getAll: async () => {
    const response = await api.get<CourseDetails[]>("/api/courses");
    return response.data;
  },

  toggleModule: async (courseId: string, moduleName: string) => {
    await api.patch(`/api/courses/${courseId}/toggle-module`, { moduleName });
  },
};
