import {
  createAsyncThunk,
  createSlice,
  type PayloadAction,
} from "@reduxjs/toolkit";

import type { CourseDetails } from "./types";
import { courseApi } from "../api/coursesApi";
import { toggleCourseModule } from "../lib/toggleCourseModel";

interface CoursesState {
  items: CourseDetails[];
  selectedCourseId: string | null;
  searchQuery: string;
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null;
}

const initialState: CoursesState = {
  items: [],
  selectedCourseId: null,
  searchQuery: "",
  status: "idle",
  error: null,
};

export const fetchCoursesThunk = createAsyncThunk(
  "courses/fetchAll",
  async () => {
    return await courseApi.getAll();
  },
);

export const toggleModuleThunk = createAsyncThunk(
  "courses/toggleModule",
  async ({
    courseId,
    moduleName,
  }: {
    courseId: string;
    moduleName: string;
  }) => {
    await courseApi.toggleModule(courseId, moduleName);
    return { courseId, moduleName };
  },
);

const coursesSlice = createSlice({
  name: "courses",
  initialState,
  reducers: {
    selectCourse(state, action: PayloadAction<string | null>) {
      state.selectedCourseId = action.payload;
    },
    setSearchQuery(state, action: PayloadAction<string>) {
      state.searchQuery = action.payload;
    },
    toggleModuleOptimistic(
      state,
      action: PayloadAction<{ courseId: string; moduleName: string }>,
    ) {
      const { courseId, moduleName } = action.payload;
      toggleCourseModule(state.items, courseId, moduleName);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCoursesThunk.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchCoursesThunk.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload;
      })
      .addCase(fetchCoursesThunk.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message || "Error loading courses";
      })
      .addCase(toggleModuleThunk.rejected, (state, action) => {
        const { courseId, moduleName } = action.meta.arg;
        toggleCourseModule(state.items, courseId, moduleName);
      });
  },
});

export const { selectCourse, setSearchQuery, toggleModuleOptimistic } =
  coursesSlice.actions;
export default coursesSlice.reducer;
