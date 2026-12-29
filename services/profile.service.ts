import { createClient } from "@/lib/supabase/client";

// ==========================================
// CUSTOMER PROFILE INTERFACE
// ==========================================

export interface CustomerProfile {
  id: string;
  full_name: string;
  email: string;
  phone: string;
  created_at: string;
  updated_at: string;
}

// ==========================================
// UPDATE PROFILE INTERFACE
// ==========================================

export interface UpdateProfileData {
  full_name: string;
  email: string;
  phone: string;
}

// ==========================================
// GET AUTHENTICATED USER
// ==========================================

const getAuthenticatedUser = async (
  expectedUserId?: string
) => {
  const supabase = createClient();

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error) {
    throw new Error(error.message);
  }

  if (!user) {
    throw new Error(
      "Please log in to access your profile."
    );
  }

  if (
    expectedUserId &&
    user.id !== expectedUserId
  ) {
    throw new Error(
      "Your account has changed. Please try again."
    );
  }

  return user;
};

// ==========================================
// FETCH CUSTOMER PROFILE
// ==========================================

export const getCustomerProfile = async (
  expectedUserId?: string
): Promise<CustomerProfile> => {
  const supabase = createClient();

  const user = await getAuthenticatedUser(
    expectedUserId
  );

  const { data, error } = await supabase
    .from("profiles")
    .select(
      "id, full_name, email, phone, created_at, updated_at"
    )
    .eq("id", user.id)
    .maybeSingle();

  if (error) {
    throw new Error(
      `[${error.code || "PROFILE_FETCH"}] ${error.message}`
    );
  }

  if (!data) {
    throw new Error(
      "Your profile was not found or is inaccessible."
    );
  }

  return {
    id: data.id,

    full_name:
      data.full_name ||
      user.user_metadata?.full_name ||
      user.email?.split("@")[0] ||
      "Customer",

    email: user.email ?? "",

    phone: data.phone ?? "",

    created_at: data.created_at,

    updated_at: data.updated_at,
  };
};

// ==========================================
// UPDATE CUSTOMER PROFILE
// ==========================================

export const updateCustomerProfile = async (
  profile: UpdateProfileData,
  expectedUserId?: string
): Promise<CustomerProfile> => {
  const supabase = createClient();

  const user = await getAuthenticatedUser(
    expectedUserId
  );

  const fullName = profile.full_name.trim();

  const phone = profile.phone.trim();

  const email = profile.email
    .trim()
    .toLowerCase();

  if (!fullName) {
    throw new Error(
      "Full name is required."
    );
  }

  // Keep the login email synchronized with Auth.

  if (
    email !==
    (user.email ?? "").toLowerCase()
  ) {
    throw new Error(
      "Changing your login email requires a separate email update."
    );
  }

  const { data, error } = await supabase
    .from("profiles")
    .update({
      full_name: fullName,
      phone,
      updated_at: new Date().toISOString(),
    })
    .eq("id", user.id)
    .select(
      "id, full_name, email, phone, created_at, updated_at"
    )
    .maybeSingle();

  if (error) {
    throw new Error(
      `[${error.code || "PROFILE_UPDATE"}] ${error.message}`
    );
  }

  if (!data) {
    throw new Error(
      "Unable to update your profile. Check profile permissions."
    );
  }

  return {
    id: data.id,

    full_name: data.full_name,

    email: user.email ?? "",

    phone: data.phone ?? "",

    created_at: data.created_at,

    updated_at: data.updated_at,
  };
};