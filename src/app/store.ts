import { configureStore } from "@reduxjs/toolkit";
import authSlice from "../features/auth/slice";
import { projectsApi } from "../features/projects/api";
import { tasksApi } from "../features/tasks/api";
import { milestonesApi } from "../features/milestones/api";
import { statusApi } from "../features/status/api";
import { alertsApi } from "../features/alerts/api";
import { adminApi } from "../features/admin/api";
import { TypedUseSelectorHook, useDispatch, useSelector } from "react-redux";

export const store = configureStore({
  reducer: {
    auth: authSlice,
    [projectsApi.reducerPath]: projectsApi.reducer,
    [tasksApi.reducerPath]: tasksApi.reducer,
    [milestonesApi.reducerPath]: milestonesApi.reducer,
    [statusApi.reducerPath]: statusApi.reducer,
    [alertsApi.reducerPath]: alertsApi.reducer,
    [adminApi.reducerPath]: adminApi.reducer,
  },
  middleware: (gDM) =>
    gDM().concat(
      projectsApi.middleware,
      tasksApi.middleware,
      milestonesApi.middleware,
      statusApi.middleware,
      alertsApi.middleware,
      adminApi.middleware
    ),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export const useAppDispatch: () => AppDispatch = useDispatch;
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
