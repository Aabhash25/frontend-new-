import { configureStore } from "@reduxjs/toolkit";
import { authApi } from "../features/auth/authApi";
import { projectsApi } from "../features/projects/projectsApi";

export const store = configureStore({
  reducer: {
    [authApi.reducerPath]: authApi.reducer,
    [projectsApi.reducerPath]: projectsApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(authApi.middleware, projectsApi.middleware),
});
