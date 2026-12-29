import {
  createSlice,
  type PayloadAction,
} from "@reduxjs/toolkit";

// ==========================================
// ADDRESS INTERFACE
// ==========================================

export interface Address {
  id: string;
  label: string;
  address: string;
  city: string;
  pinCode: string;
  isDefault: boolean;
}

// ==========================================
// USER INTERFACE
// ==========================================

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  addresses?: Address[];
}

// ==========================================
// AUTHENTICATION STATE
// ==========================================

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  rememberMe: boolean;
}

// ==========================================
// LOGIN PAYLOAD
// ==========================================

interface LoginPayload {
  user: User;
  rememberMe: boolean;
}

// ==========================================
// PROFILE UPDATE PAYLOAD
// ==========================================

interface UpdateProfilePayload {
  id: string;
  name: string;
  email: string;
  phone: string;
}

// ==========================================
// INITIAL STATE
// ==========================================

const initialState: AuthState = {
  user: null,
  isAuthenticated: false,
  rememberMe: false,
};

// ==========================================
// AUTH SLICE
// ==========================================

const authSlice = createSlice({
  name: "auth",

  initialState,

  reducers: {
    // ======================================
    // LOGIN AND SIGNUP
    // ======================================

    login: (
      state,
      action: PayloadAction<LoginPayload>
    ) => {
      const { user, rememberMe } =
        action.payload;

      const existingUser = state.user;

      const isSameUser =
        existingUser?.id === user.id;

      state.user = {
        id: user.id,

        name: isSameUser
          ? existingUser?.name ?? user.name
          : user.name,

        email: user.email,

        phone: isSameUser
          ? existingUser?.phone ??
            user.phone ??
            ""
          : user.phone ?? "",

        addresses: isSameUser
          ? existingUser?.addresses ?? []
          : user.addresses ?? [],
      };

      state.isAuthenticated = true;

      state.rememberMe = rememberMe;
    },

    // ======================================
    // LOGOUT
    // ======================================

    logout: () => {
      return initialState;
    },

    // ======================================
    // UPDATE CUSTOMER PROFILE
    // ======================================

    updateProfile: (
      state,
      action: PayloadAction<UpdateProfilePayload>
    ) => {
      if (
        !state.user ||
        state.user.id !== action.payload.id
      ) {
        return;
      }

      state.user.name =
        action.payload.name;

      state.user.email =
        action.payload.email;

      state.user.phone =
        action.payload.phone;
    },

    // ======================================
    // STORE CUSTOMER ADDRESSES
    // ======================================

    setAddresses: (
      state,
      action: PayloadAction<Address[]>
    ) => {
      if (!state.user) {
        return;
      }

      state.user.addresses =
        action.payload;
    },

    // ======================================
    // RESTORE AUTHENTICATED USER
    // ======================================

    restoreAuth: (
      state,
      action: PayloadAction<AuthState>
    ) => {
      const {
        user,
        isAuthenticated,
        rememberMe,
      } = action.payload;

      if (
        !user?.id ||
        !isAuthenticated
      ) {
        return initialState;
      }

      state.user = {
        id: user.id,

        name: user.name,

        email: user.email,

        phone: user.phone ?? "",

        addresses: user.addresses ?? [],
      };

      state.isAuthenticated = true;

      state.rememberMe = rememberMe;
    },
  },
});

// ==========================================
// EXPORT ACTIONS
// ==========================================

export const {
  login,
  logout,
  updateProfile,
  setAddresses,
  restoreAuth,
} = authSlice.actions;

// ==========================================
// EXPORT REDUCER
// ==========================================

export default authSlice.reducer;