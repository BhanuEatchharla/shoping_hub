import type { User } from "@supabase/supabase-js";

import { createClient } from "@/lib/supabase/client";

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  phone: string;
}

// Format Supabase user

export function mapAuthUser(user: User): AuthUser {
  return {
    id: user.id,
    name:
      user.user_metadata?.full_name ||
      user.email?.split("@")[0] ||
      "Customer",
    email: user.email ?? "",
    phone: user.phone ?? "",
  };
}

// Signup

export async function signupUser(
  fullName: string,
  email: string,
  password: string
) {
  const supabase = createClient();

  const { data, error } =
    await supabase.auth.signUp({
      email: email.trim().toLowerCase(),
      password,
      options: {
        data: {
          full_name: fullName.trim(),
        },
      },
    });

  if (error) {
    throw new Error(error.message);
  }

  if (!data.user || !data.session) {
    throw new Error(
      "Account created but no active session. Check your Supabase email confirmation settings."
    );
  }

  return mapAuthUser(data.user);
}

// Login

export async function loginUser(
  email: string,
  password: string
) {
  const supabase = createClient();

  const { data, error } =
    await supabase.auth.signInWithPassword({
      email: email.trim().toLowerCase(),
      password,
    });

  if (error) {
    throw new Error(error.message);
  }

  return mapAuthUser(data.user);
}

// Logout

export async function logoutUser() {
  const supabase = createClient();

  const { error } =
    await supabase.auth.signOut({
      scope: "local",
    });

  if (error) {
    throw new Error(error.message);
  }
}

// Get logged-in user

export async function getCurrentUser() {
  const supabase = createClient();

  const { data, error } =
    await supabase.auth.getUser();

  if (error || !data.user) {
    return null;
  }

  return mapAuthUser(data.user);
}