import {
  createAsyncThunk,
  createSlice,
  type PayloadAction,
} from "@reduxjs/toolkit";
import api from "@/shared/api/client";

export interface PhoneItem {
  number: string;
}

export interface LanguageItem {
  value: string;
  label: string;
}

export interface SocialItem {
  name: string;
  url: string;
}

export interface UserProfileData {
  fullName: string;
  group?: string;
  specialty: string;
  phone?: string;
  email: string;
  city: string;
  isOnline?: boolean;
  phones?: PhoneItem[];
  languages?: LanguageItem[];
  socials?: SocialItem[];
}

export interface UserState {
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

// Асинхронний thunk для завантаження даних користувача з сервера
export const fetchUserProfileThunk = createAsyncThunk(
  "user/fetchProfile",
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get<UserProfileData>("/api/update-profile");
      return response.data;
    } catch (err: unknown) {
      const error = err as { response?: { data?: { message?: string } }; message?: string };
      return rejectWithValue(
        error.response?.data?.message || error.message || "Помилка завантаження профілю",
      );
    }
  },
);

// Асинхронний thunk для оновлення даних користувача на сервері та у стейті
export const updateUserProfileThunk = createAsyncThunk(
  "user/updateProfile",
  async (formData: Partial<UserProfileData>, { rejectWithValue }) => {
    try {
      const response = await api.post("/api/update-profile", formData);
      return response.data?.data || response.data || formData;
    } catch (err: unknown) {
      const error = err as { response?: { data?: { message?: string } }; message?: string };
      return rejectWithValue(
        error.response?.data?.message || error.message || "Помилка оновлення профілю",
      );
    }
  },
);

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    // Синхронна дія встановлення повних даних користувача
    setUserProfile(state, action: PayloadAction<UserProfileData>) {
      state.profile = action.payload;
      state.status = "succeeded";
      state.error = null;
    },
    // Синхронна дія часткового оновлення даних користувача
    updateProfile(state, action: PayloadAction<Partial<UserProfileData>>) {
      state.profile = {
        ...state.profile,
        ...action.payload,
      };
      state.status = "succeeded";
      state.error = null;
    },
    // Скидання до значень за замовчуванням
    resetUserProfile(state) {
      state.profile = defaultProfile;
      state.status = "idle";
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // fetchUserProfileThunk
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
      // updateUserProfileThunk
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
