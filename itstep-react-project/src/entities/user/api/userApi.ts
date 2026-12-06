import api from "@/shared/api/client";

import type { UserProfileData } from "../model/types";

export const userApi = {
  getProfile: async (): Promise<UserProfileData> => {
    const response = await api.get<UserProfileData>("/api/update-profile");
    return response.data;
  },

  updateProfile: async (
    formData: Partial<UserProfileData>,
  ): Promise<UserProfileData> => {
    const response = await api.post("/api/update-profile", formData);
    return response.data?.data || response.data || formData;
  },
};
