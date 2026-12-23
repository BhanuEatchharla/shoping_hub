"use client";

import {
  useCallback,
  useRef,
  useState,
} from "react";

import {
  useAppDispatch,
  useAppSelector,
} from "@/store/hooks";

import {
  setAddresses,
  type Address,
} from "@/store/slices/authSlice";

import {
  getCustomerAddresses,
  createCustomerAddress,
  updateCustomerAddress,
  deleteCustomerAddress,
  setCustomerDefaultAddress,
  type AddressInput,
} from "@/services/address.service";

export function useAddresses() {
  const dispatch = useAppDispatch();

  const user = useAppSelector(
    (state) => state.auth.user
  );

  const addresses = user?.addresses ?? [];

  const [loading, setLoading] =
    useState(false);

  const [saving, setSaving] =
    useState(false);

  const [error, setError] =
    useState<string | null>(null);

  const busyRef = useRef(false);

  // Retrieve saved addresses

  const fetchAddresses = useCallback(
    async (signal?: AbortSignal) => {
      try {
        setLoading(true);

        setError(null);

        const data =
          await getCustomerAddresses();

        if (signal?.aborted) {
          return false;
        }

        dispatch(setAddresses(data));

        return true;
      } catch (error) {
        if (!signal?.aborted) {
          setError(
            error instanceof Error
              ? error.message
              : "Unable to load addresses."
          );
        }

        return false;
      } finally {
        if (!signal?.aborted) {
          setLoading(false);
        }
      }
    },
    [dispatch]
  );

  // Common database operation handler

  const executeOperation = async (
    operation: () => Promise<Address[]>
  ): Promise<boolean> => {
    if (busyRef.current) return false;

    busyRef.current = true;

    setSaving(true);

    setError(null);

    try {
      const updatedAddresses =
        await operation();

      dispatch(
        setAddresses(updatedAddresses)
      );

      return true;
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Address operation failed."
      );

      return false;
    } finally {
      busyRef.current = false;

      setSaving(false);
    }
  };

  // Add address

  const addAddress = (
    address: AddressInput
  ) => {
    return executeOperation(() =>
      createCustomerAddress(address)
    );
  };

  // Edit address

  const editAddress = (
    id: string,
    address: AddressInput
  ) => {
    return executeOperation(() =>
      updateCustomerAddress(id, address)
    );
  };

  // Delete address

  const removeAddress = (id: string) => {
    return executeOperation(() =>
      deleteCustomerAddress(id)
    );
  };

  // Set default address

  const makeDefaultAddress = (
    id: string
  ) => {
    return executeOperation(() =>
      setCustomerDefaultAddress(id)
    );
  };

  return {
    addresses,
    loading,
    saving,
    error,
    fetchAddresses,
    addAddress,
    editAddress,
    removeAddress,
    makeDefaultAddress,
    clearError: () => setError(null),
  };
}