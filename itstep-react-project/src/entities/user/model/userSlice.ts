import {
  createAsyncThunk,
  createSlice,
  type PayloadAction,
} from "@reduxjs/toolkit";

import { userApi } from "../api/userApi";
import type { UserProfileData } from "./types";

interface UserState {
  profile: UserProfileData;
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null;
}

const defaultProfile: UserProfileData = {
  fullName: "Лев",
  group: "P-410",
  specialty: "Fullstack Developer",
  phone: "+380 12 345 67 89",
  email: "lvumba@gmail.com",
  city: "Одеса, Україна",
  isOnline: true,
  phones: [{ number: "+380 12 345 67 89" }],
  languages: [
    { value: "uk", label: "Українська" },
    { value: "en", label: "Англійська" },
  ],
  socials: [{ name: "GitHub", url: "https://github.com" }],
};

const initialState: UserState = {
  profile: defaultProfile,
  status: "idle",
  error: null,
};

export const fetchUserProfileThunk = createAsyncThunk(
  "user/fetchProfile",
  async (_, { rejectWithValue }) => {
    try {
      return await userApi.getProfile();
    } catch (err: unknown) {
      const error = err as {
        response?: { data?: { message?: string } };
        message?: string;
      };
      return rejectWithValue(
        error.response?.data?.message ||
          error.message ||
          "Помилка завантаження профілю",
      );
    }
  },
);

export const updateUserProfileThunk = createAsyncThunk(
  "user/updateProfile",
  async (formData: Partial<UserProfileData>, { rejectWithValue }) => {
    try {
      return await userApi.updateProfile(formData);
    } catch (err: unknown) {
      const error = err as {
        response?: { data?: { message?: string } };
        message?: string;
      };
      return rejectWithValue(
        error.response?.data?.message ||
          error.message ||
          "Помилка оновлення профілю",
      );
    }
  },
);

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setUserProfile(state, action: PayloadAction<UserProfileData>) {
      state.profile = action.payload;
      state.status = "succeeded";
      state.error = null;
    },
    updateProfile(state, action: PayloadAction<Partial<UserProfileData>>) {
      state.profile = {
        ...state.profile,
        ...action.payload,
      };
      state.status = "succeeded";
      state.error = null;
    },
    resetUserProfile(state) {
      state.profile = defaultProfile;
      state.status = "idle";
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUserProfileThunk.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchUserProfileThunk.fulfilled, (state, action) => {
        state.status = "succeeded";
        if (action.payload) {
          state.profile = {
            ...state.profile,
            ...action.payload,
          };
        }
      })
      .addCase(fetchUserProfileThunk.rejected, (state, action) => {
        state.status = "failed";
        state.error =
          (action.payload as string) ||
          action.error.message ||
          "Помилка завантаження профілю";
      })
      .addCase(updateUserProfileThunk.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(updateUserProfileThunk.fulfilled, (state, action) => {
        state.status = "succeeded";
        if (action.payload) {
          state.profile = {
            ...state.profile,
            ...action.payload,
          };
        }
      })
      .addCase(updateUserProfileThunk.rejected, (state, action) => {
        state.status = "failed";
        state.error =
          (action.payload as string) ||
          action.error.message ||
          "Помилка оновлення профілю";
      });
  },
});

export const { setUserProfile, updateProfile, resetUserProfile } =
  userSlice.actions;

export default userSlice.reducer;
