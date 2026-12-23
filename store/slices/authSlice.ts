import {
  createSlice,
  type PayloadAction,
} from "@reduxjs/toolkit";

export interface Address {
  id: string;
  label: string;
  address: string;
  city: string;
  pinCode: string;
  isDefault: boolean;
}

export interface User {
  name: string;
  email: string;
  phone: string;
  addresses?: Address[];
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  rememberMe: boolean;
}

const initialState: AuthState = {
  user: null,
  isAuthenticated: false,
  rememberMe: false,
};

const authSlice = createSlice({
  name: "auth",

  initialState,

  reducers: {
    // Existing demo login

    login: (
      state,
      action: PayloadAction<{
        user: User;
        rememberMe: boolean;
      }>
    ) => {
      state.user = {
        ...action.payload.user,
        addresses: [],
      };

      state.isAuthenticated = true;

      state.rememberMe =
        action.payload.rememberMe;
    },

    // Logout

    logout: (state) => {
      state.isAuthenticated = false;

      state.rememberMe = false;
    },

    // Update customer profile

    updateProfile: (
      state,
      action: PayloadAction<{
        name: string;
        email: string;
        phone: string;
      }>
    ) => {
      if (state.user) {
        state.user.name = action.payload.name;

        state.user.email = action.payload.email;

        state.user.phone = action.payload.phone;
      }
    },

    // Store addresses retrieved from Supabase

    setAddresses: (
      state,
      action: PayloadAction<Address[]>
    ) => {
      if (state.user) {
        state.user.addresses = action.payload;
      }
    },

    // Restore existing demo session

    restoreAuth: (
      state,
      action: PayloadAction<AuthState>
    ) => {
      const user = action.payload.user;

      state.user = user
        ? {
            ...user,
            addresses: [],
          }
        : null;

      state.isAuthenticated =
        action.payload.isAuthenticated;

      state.rememberMe =
        action.payload.rememberMe;
    },
  },
});

export const {
  login,
  logout,
  updateProfile,
  setAddresses,
  restoreAuth,
} = authSlice.actions;

export default authSlice.reducer;