import { createClient } from "@/lib/supabase/client";

import type {
  Address,
} from "@/store/slices/authSlice";

interface AddressRecord {
  id: string;
  customer_id: number;
  label: string;
  address: string;
  city: string;
  pin_code: string;
  is_default: boolean;
  created_at: string;
  updated_at: string;
}

export type AddressInput = Omit<Address, "id">;

type AddressAction =
  | "add"
  | "edit"
  | "delete"
  | "default";

// Convert database columns to frontend format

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

// Retrieve saved addresses

export const getCustomerAddresses =
  async (): Promise<Address[]> => {
    const supabase = createClient();

    const { data, error } = await supabase
      .from("customer_addresses")
      .select("*")
      .eq("customer_id", 1)
      .order("is_default", {
        ascending: false,
      })
      .order("created_at", {
        ascending: false,
      });

    if (error) {
      console.error(
        "Fetch addresses error:",
        error
      );

      throw new Error(
        `[${error.code}] ${error.message}`
      );
    }

    return (data ?? []).map(mapAddress);
  };

// Common address database operation

const manageAddress = async (
  action: AddressAction,
  id?: string,
  address?: AddressInput
): Promise<Address[]> => {
  const supabase = createClient();

  const { data, error } = await supabase.rpc(
    "manage_customer_address",
    {
      p_action: action,

      p_id: id ?? null,

      p_label: address?.label.trim() ?? null,

      p_address:
        address?.address.trim() ?? null,

      p_city: address?.city.trim() ?? null,

      p_pin_code:
        address?.pinCode.trim() ?? null,

      p_is_default:
        address?.isDefault ?? false,
    }
  );

  if (error) {
    console.error(
      "Address operation error:",
      error
    );

    throw new Error(
      `[${error.code}] ${error.message}`
    );
  }

  return ((data ?? []) as AddressRecord[])
    .map(mapAddress);
};

// Add address

export const createCustomerAddress = (
  address: AddressInput
): Promise<Address[]> => {
  return manageAddress(
    "add",
    undefined,
    address
  );
};

// Edit address

export const updateCustomerAddress = (
  id: string,
  address: AddressInput
): Promise<Address[]> => {
  return manageAddress(
    "edit",
    id,
    address
  );
};

// Delete address

export const deleteCustomerAddress = (
  id: string
): Promise<Address[]> => {
  return manageAddress("delete", id);
};

// Set default address

export const setCustomerDefaultAddress = (
  id: string
): Promise<Address[]> => {
  return manageAddress("default", id);
};

