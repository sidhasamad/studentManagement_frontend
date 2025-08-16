import { configureStore } from '@reduxjs/toolkit';
import authReducer from './auth/authSlice';
import studentReducer from './admin/studentSlice';
import courseReducer from './admin/courseSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    students: studentReducer,
    course: courseReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false
    })
});