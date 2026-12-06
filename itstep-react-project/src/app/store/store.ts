import { configureStore } from "@reduxjs/toolkit";

import { coursesReducer } from "@/entities/course";
import { userReducer } from "@/entities/user";

export const store = configureStore({
  reducer: {
    courses: coursesReducer,
    user: userReducer,
  },
});

declare global {
  type RootState = ReturnType<typeof store.getState>;
  type AppDispatch = typeof store.dispatch;
}
