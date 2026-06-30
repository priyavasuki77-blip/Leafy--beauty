import { createSlice } from '@reduxjs/toolkit';
const authSlice = createSlice({
  name: 'auth',
  initialState: { user: null, isAuthenticated: false },
  reducers: {
    loginSuccess: (state, action) => {
      state.user = action.payload.user;
      state.isAuthenticated = true;
      localStorage.setItem('accessToken', action.payload.accessToken);
    },
    logout: (state) => { state.user = null; state.isAuthenticated = false; localStorage.removeItem('accessToken'); }
  }
});
export const { loginSuccess, logout } = authSlice.actions;
export default authSlice.reducer;
