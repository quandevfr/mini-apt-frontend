// Libs
import { createAsyncThunk } from '@reduxjs/toolkit';

// Apis
import { authApi } from '@/apis/authApi';

// Types
import type { SignInReq } from '@/types/auth';
import { tokenManager } from '@/libs/tokenManager';
import { toAuthError } from '@/libs/authError';
import { refreshAccessToken } from '@/apis/axiosClient';

export const signIn = createAsyncThunk(
  'auth/signin',
  async (credentials: SignInReq, { rejectWithValue }) => {
    try {
      const res = await authApi.signIn(credentials);
      const token = res.accessToken;

      tokenManager.set(token);
      // localStorage.setItem('user', JSON.stringify(res.user));

      return res;
    } catch (error) {
      // return rejectWithValue('sign in failed');
      return rejectWithValue(toAuthError(error, 'sign in failed'));
    }
  }
);

export const signOut = createAsyncThunk('auth/signout', async (_, { rejectWithValue }) => {
  try {
    await authApi.signOut();
  } catch {
    return rejectWithValue('sign out failed');
  } finally {
    tokenManager.clear();
  }
});

export const fetchMe = createAsyncThunk('auth/me', async (_, { rejectWithValue }) => {
  try {
    const res = await authApi.fetchMe();

    return res;
  } catch (error) {
    // return rejectWithValue('fetch me failed');
    return rejectWithValue(toAuthError(error, 'fetch me failed'));
  }
});

export const refresh = createAsyncThunk('auth/refresh', async (_, { rejectWithValue }) => {
  try {
    const accessToken = await refreshAccessToken();

    return { accessToken };
  } catch (error) {
    console.log('refresh error:', error);
    const authError = toAuthError(error, 'refresh token failed');

    if (authError.status === 401 || authError.status === 403) {
      tokenManager.clear();
    }
    // return rejectWithValue('refresh token failed');
    return rejectWithValue(authError);
  }
});
