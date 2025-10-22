import { createSlice, PayloadAction } from "@reduxjs/toolkit";


interface AuthState {
  token: string | null;
  user: any | null;
  isOnboarded: boolean; // ✅ new
}

const initialState: AuthState = {
  token: null,
  user: null,
  isOnboarded: false,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setCredentials: (
      state,
      action: PayloadAction<{ token: string; user: any }>
    ) => {
      state.token = action.payload.token;
      state.user = action.payload.user;
    },
    setOnboarded: (state, action: PayloadAction<boolean>) => {
      state.isOnboarded = action.payload;
    },
    clearCredentials: (state) => {
      state.token = null;
      state.user = null;
      state.isOnboarded = false;
    },
  },
});

export const { setCredentials, setOnboarded, clearCredentials } =
  authSlice.actions;
export default authSlice.reducer;

