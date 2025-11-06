// src/features/auth/authSlice.js
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  access: localStorage.getItem('accessToken') || null,
  refresh: localStorage.getItem('refreshToken') || null,
  user: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setCredentials: (state, action) => {
      const { access, refresh, user } = action.payload;
      state.access = access;
      state.refresh = refresh;
      state.user = user;

      localStorage.setItem('accessToken', access);
      localStorage.setItem('refreshToken', refresh);
    },
    logOut: (state) => {
      state.access = null;
      state.refresh = null;
      state.user = null;
      localStorage.removeItem('accessToken');
      localStorage.removeItem('refreshToken');
    },
  },
});

export const { setCredentials, logOut } = authSlice.actions;
export default authSlice.reducer;