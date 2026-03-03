import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import type { User, LoginRequest, RegisterRequest, UserState } from '../types/user';

const initialState: UserState = {
  user: null,
  isLoading: false,
  error: null,
  isAuthenticated: false,
};

// 模拟登录API调用
export const login = createAsyncThunk('user/login', async (credentials: LoginRequest) => {
  return new Promise<User>((resolve, reject) => {
    setTimeout(() => {
      if (credentials.email === 'test@example.com' && credentials.password === 'password123') {
        resolve({
          id: '1',
          username: 'TestUser',
          email: 'test@example.com',
          avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Minecraft%20player%20avatar&image_size=square',
          createdAt: '2023-01-01',
          role: 'user',
        });
      } else {
        reject(new Error('Invalid credentials'));
      }
    }, 1000);
  });
});

// 模拟注册API调用
export const register = createAsyncThunk('user/register', async (userData: RegisterRequest) => {
  return new Promise<User>((resolve) => {
    setTimeout(() => {
      resolve({
        id: '2',
        username: userData.username,
        email: userData.email,
        avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Minecraft%20player%20avatar&image_size=square',
        createdAt: new Date().toISOString(),
        role: 'user',
      });
    }, 1000);
  });
});

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    logout: (state) => {
      state.user = null;
      state.isAuthenticated = false;
    },
  },
  extraReducers: (builder) => {
    builder
      // 登录
      .addCase(login.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload;
        state.isAuthenticated = true;
      })
      .addCase(login.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message || 'Login failed';
      })
      // 注册
      .addCase(register.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(register.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload;
        state.isAuthenticated = true;
      })
      .addCase(register.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message || 'Registration failed';
      });
  },
});

export const { logout } = userSlice.actions;
export default userSlice.reducer;
