import { createClient } from "@/lib/supabase/client";

export interface CustomerProfile {
  id: number;
  full_name: string;
  email: string;
  phone: string;
  created_at: string;
  updated_at: string;
}

export interface UpdateProfileData {
  full_name: string;
  email: string;
  phone: string;
}

const PROFILE_ID = 1;

// Fetch customer profile

export const getCustomerProfile =
  async (): Promise<CustomerProfile> => {
    const supabase = createClient();

    const { data, error } = await supabase
      .from("customer_profile")
      .select("*")
      .eq("id", PROFILE_ID)
      .single();

    if (error) {
      console.error("Fetch profile error:", {
        message: error.message,
        code: error.code,
        details: error.details,
        hint: error.hint,
      });

      throw new Error(
        `[${error.code}] ${error.message}`
      );
    }

    return data;
  };

// Update customer profile

export const updateCustomerProfile = async (
  profile: UpdateProfileData
): Promise<CustomerProfile> => {
  const supabase = createClient();

  const { data, error } = await supabase
    .from("customer_profile")
    .update({
      full_name: profile.full_name.trim(),
      email: profile.email.trim().toLowerCase(),
      phone: profile.phone.trim(),
    })
    .eq("id", PROFILE_ID)
    .select("*")
    .single();

  if (error) {
    console.error("Supabase update error:", {
      message: error.message,
      code: error.code,
      details: error.details,
      hint: error.hint,
    });

    throw new Error(
      `[${error.code}] ${error.message}`
    );
  }

  return data;
};