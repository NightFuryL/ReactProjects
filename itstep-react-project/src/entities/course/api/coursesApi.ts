import api from "@/shared/api/client";
import { courseDetailsData } from "@/shared/api/mocks/courses";

import type { CourseDetails, SearchCourseResult } from "../model/types";

export const courseApi = {
  getAll: async () => {
    const response = await api.get<CourseDetails[]>("/api/courses");
    return response.data;
  },

  getById: async (courseId: string): Promise<CourseDetails> => {
    try {
      const response = await api.get<CourseDetails>(`/api/courses/${courseId}`);
      return response.data;
    } catch (err) {
      const local = courseDetailsData.find((c) => c.id === courseId);
      if (local) return local;
      throw err;
    }
  },

  search: async (query: string): Promise<SearchCourseResult[]> => {
    const response = await api.get<SearchCourseResult[]>(
      "/api/courses/search",
      {
        params: { q: query },
      },
    );
    return response.data;
  },

  toggleModule: async (courseId: string, moduleName: string) => {
    await api.patch(`/api/courses/${courseId}/toggle-module`, { moduleName });
  },
};
