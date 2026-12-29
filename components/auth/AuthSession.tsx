"use client";

import { useEffect } from "react";

import { createClient } from "@/lib/supabase/client";

import {
  useAppDispatch,
} from "@/store/hooks";

import {
  login,
  logout,
} from "@/store/slices/authSlice";

import {
  mapAuthUser,
} from "@/services/auth.service";

export default function AuthSession() {
  const dispatch = useAppDispatch();

  useEffect(() => {
    const supabase = createClient();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        if (session?.user) {
          dispatch(
            login({
              user: mapAuthUser(session.user),
              rememberMe: true,
            })
          );
        } else {
          dispatch(logout());
        }
      }
    );

    return () => {
      subscription.unsubscribe();
    };
  }, [dispatch]);

  return null;
}