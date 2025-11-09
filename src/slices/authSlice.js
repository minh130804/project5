import { createSlice } from '@reduxjs/toolkit';
import Cookies from 'js-cookie';

// Thử đọc state ban đầu từ cookie
const initialToken = Cookies.get('token');
const initialUser = Cookies.get('user') ? JSON.parse(Cookies.get('user')) : null;

const initialState = {
  user: initialUser,
  token: initialToken,
};

export const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    loginSuccess: (state, action) => {
      state.user = action.payload.user;
      state.token = action.payload.token;
      Cookies.set('token', action.payload.token, { expires: 7 });
      Cookies.set('user', JSON.stringify(action.payload.user), { expires: 7 });
    },
    logoutSuccess: (state) => {
      state.user = null;
      state.token = null;
      Cookies.remove('token');
      Cookies.remove('user');
    },
  },
});

export const { loginSuccess, logoutSuccess } = authSlice.actions;
export default authSlice.reducer;