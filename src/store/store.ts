import { configureStore } from '@reduxjs/toolkit';
import modReducer from './modSlice';
import userReducer from './userSlice';

export const store = configureStore({
  reducer: {
    mods: modReducer,
    user: userReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
