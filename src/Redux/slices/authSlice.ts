import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface AuthState {
  token: string | null;
  user: any | null;
  isOnboarded: boolean;
  fcmToken: string | null; // ✅ added
}

const initialState: AuthState = {
  token: null,
  user: null,
  isOnboarded: false,
  fcmToken: null, // ✅ added
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: { 
    setCredentials: (state, action: PayloadAction<{ token: string; user: any }>,) => {
      state.token = action.payload.token;
      state.user = action.payload.user;
    },

    setOnboarded: (state, action: PayloadAction<boolean>) => {
      state.isOnboarded = action.payload;
    },

    setFcmToken: (state, action: PayloadAction<string>) => {
      // ✅ store FCM token separately
      state.fcmToken = action.payload;
    },

    clearCredentials: state => {
      state.token = null;
      state.user = null;
      state.isOnboarded = false;
      state.fcmToken = null; // ✅ clear on logout
    },
  },
});

export const { setCredentials, setOnboarded, clearCredentials, setFcmToken } =
  authSlice.actions;

export default authSlice.reducer;
