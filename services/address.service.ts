import { createClient } from "@/lib/supabase/client";

import type {
  Address,
} from "@/store/slices/authSlice";

// ==========================================
// DATABASE ADDRESS INTERFACE
// ==========================================

interface AddressRecord {
  id: string;
  user_id: string;
  customer_id: number | null;
  label: string;
  address: string;
  city: string;
  pin_code: string;
  is_default: boolean;
  created_at: string;
  updated_at: string;
}

// ==========================================
// ADDRESS INPUT
// ==========================================

export type AddressInput = Omit<
  Address,
  "id"
>;

// ==========================================
// ADDRESS ACTION
// ==========================================

type AddressAction =
  | "add"
  | "edit"
  | "delete"
  | "default";

// ==========================================
// MAP DATABASE ADDRESS TO FRONTEND
// ==========================================

const mapAddress = (
  record: AddressRecord
): Address => {
  return {
    id: record.id,

    label: record.label,

    address: record.address,

    city: record.city,

    pinCode: record.pin_code,

    isDefault: record.is_default,
  };
};

// ==========================================
// GET LOGGED-IN CUSTOMER ID
// ==========================================

const getAuthenticatedUserId = async (
  expectedUserId?: string
): Promise<string> => {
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
      "Please log in to access your addresses."
    );
  }

  if (
    expectedUserId &&
    expectedUserId !== user.id
  ) {
    throw new Error(
      "Your account has changed. Please try again."
    );
  }

  return user.id;
};

// ==========================================
// FETCH CUSTOMER ADDRESSES
// ==========================================

export const getCustomerAddresses = async (
  expectedUserId?: string,
  signal?: AbortSignal
): Promise<Address[]> => {
  const supabase = createClient();

  const userId =
    await getAuthenticatedUserId(
      expectedUserId
    );

  const query = supabase
    .from("customer_addresses")
    .select("*")
    .eq("user_id", userId)
    .order("is_default", {
      ascending: false,
    })
    .order("created_at", {
      ascending: false,
    });

  if (signal) {
    query.abortSignal(signal);
  }

  const { data, error } = await query;

  if (error) {
    throw new Error(
      `[${error.code || "ADDRESS_FETCH"}] ${
        error.message
      }`
    );
  }

  return (
    (data ?? []) as AddressRecord[]
  ).map(mapAddress);
};

// ==========================================
// COMMON ADDRESS OPERATION
// ==========================================

const manageAddress = async (
  action: AddressAction,
  id?: string,
  address?: AddressInput,
  expectedUserId?: string
): Promise<Address[]> => {
  const supabase = createClient();

  const userId =
    await getAuthenticatedUserId(
      expectedUserId
    );

  const { data, error } = await supabase.rpc(
    "manage_customer_address_v2",
    {
      p_action: action,

      p_expected_user_id: userId,

      p_id: id ?? null,

      p_label:
        address?.label.trim() ?? null,

      p_address:
        address?.address.trim() ?? null,

      p_city:
        address?.city.trim() ?? null,

      p_pin_code:
        address?.pinCode.trim() ?? null,

      p_is_default:
        address?.isDefault ?? false,
    }
  );

  if (error) {
    throw new Error(
      `[${error.code || "ADDRESS_OPERATION"}] ${
        error.message
      }`
    );
  }

  return (
    (data ?? []) as AddressRecord[]
  ).map(mapAddress);
};

// ==========================================
// ADD CUSTOMER ADDRESS
// ==========================================

export const createCustomerAddress = (
  address: AddressInput,
  userId?: string
): Promise<Address[]> => {
  return manageAddress(
    "add",
    undefined,
    address,
    userId
  );
};

// ==========================================
// UPDATE CUSTOMER ADDRESS
// ==========================================

export const updateCustomerAddress = (
  id: string,
  address: AddressInput,
  userId?: string
): Promise<Address[]> => {
  return manageAddress(
    "edit",
    id,
    address,
    userId
  );
};

// ==========================================
// DELETE CUSTOMER ADDRESS
// ==========================================

export const deleteCustomerAddress = (
  id: string,
  userId?: string
): Promise<Address[]> => {
  return manageAddress(
    "delete",
    id,
    undefined,
    userId
  );
};

// ==========================================
// SET DEFAULT ADDRESS
// ==========================================

export const setCustomerDefaultAddress = (
  id: string,
  userId?: string
): Promise<Address[]> => {
  return manageAddress(
    "default",
    id,
    undefined,
    userId
  );
};