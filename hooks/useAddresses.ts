"use client";

import {
  useCallback,
  useRef,
  useState,
} from "react";

import { useStore } from "react-redux";

import type { AppStore } from "@/store";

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

  const store = useStore<
    ReturnType<AppStore["getState"]>
  >();

  const user = useAppSelector(
    (state) => state.auth.user
  );

  const isAuthenticated = useAppSelector(
    (state) => state.auth.isAuthenticated
  );

  const userId = user?.id;

  const addresses = user?.addresses ?? [];

  const [loading, setLoading] =
    useState(false);

  const [saving, setSaving] =
    useState(false);

  const [error, setError] =
    useState<string | null>(null);

  const busyRef = useRef(false);

  const requestIdRef = useRef(0);

  // ========================================
  // CHECK CURRENT CUSTOMER
  // ========================================

  const isCurrentUser = useCallback(
    (id: string) => {
      const auth = store.getState().auth;

      return (
        auth.isAuthenticated &&
        auth.user?.id === id
      );
    },
    [store]
  );

  // ========================================
  // FETCH CUSTOMER ADDRESSES
  // ========================================

  const fetchAddresses = useCallback(
    async (
      signal?: AbortSignal
    ): Promise<boolean> => {
      if (
        !isAuthenticated ||
        !userId ||
        signal?.aborted
      ) {
        return false;
      }

      const requestId =
        ++requestIdRef.current;

      try {
        setLoading(true);

        setError(null);

        const data =
          await getCustomerAddresses(
            userId,
            signal
          );

        if (
          signal?.aborted ||
          !isCurrentUser(userId) ||
          requestId !== requestIdRef.current
        ) {
          return false;
        }

        dispatch(setAddresses(data));

        return true;
      } catch (error) {
        if (
          !signal?.aborted &&
          isCurrentUser(userId) &&
          requestId === requestIdRef.current
        ) {
          const message =
            error instanceof Error
              ? error.message
              : "Unable to load addresses.";

          console.error(
            "Address fetch failed:",
            message
          );

          setError(message);
        }

        return false;
      } finally {
        if (
          requestId === requestIdRef.current
        ) {
          setLoading(false);
        }
      }
    },
    [
      dispatch,
      isAuthenticated,
      userId,
      isCurrentUser,
    ]
  );

  // ========================================
  // COMMON DATABASE OPERATION
  // ========================================

  const executeOperation = useCallback(
    async (
      operation: (
        currentUserId: string
      ) => Promise<Address[]>
    ): Promise<boolean> => {
      if (
        !isAuthenticated ||
        !userId ||
        !isCurrentUser(userId)
      ) {
        setError(
          "Please log in to manage addresses."
        );

        return false;
      }

      if (busyRef.current) {
        return false;
      }

      busyRef.current = true;

      requestIdRef.current += 1;

      setLoading(false);

      setSaving(true);

      setError(null);

      try {
        const updatedAddresses =
          await operation(userId);

        if (!isCurrentUser(userId)) {
          return false;
        }

        requestIdRef.current += 1;

        setLoading(false);

        dispatch(
          setAddresses(updatedAddresses)
        );

        return true;
      } catch (error) {
        if (isCurrentUser(userId)) {
          const message =
            error instanceof Error
              ? error.message
              : "Address operation failed.";

          console.error(
            "Address operation failed:",
            message
          );

          setError(message);
        }

        return false;
      } finally {
        busyRef.current = false;

        setSaving(false);
      }
    },
    [
      dispatch,
      isAuthenticated,
      userId,
      isCurrentUser,
    ]
  );

  // ========================================
  // ADD ADDRESS
  // ========================================

  const addAddress = useCallback(
    (address: AddressInput) => {
      return executeOperation(
        (currentUserId) =>
          createCustomerAddress(
            address,
            currentUserId
          )
      );
    },
    [executeOperation]
  );

  // ========================================
  // EDIT ADDRESS
  // ========================================

  const editAddress = useCallback(
    (
      id: string,
      address: AddressInput
    ) => {
      return executeOperation(
        (currentUserId) =>
          updateCustomerAddress(
            id,
            address,
            currentUserId
          )
      );
    },
    [executeOperation]
  );

  // ========================================
  // DELETE ADDRESS
  // ========================================

  const removeAddress = useCallback(
    (id: string) => {
      return executeOperation(
        (currentUserId) =>
          deleteCustomerAddress(
            id,
            currentUserId
          )
      );
    },
    [executeOperation]
  );

  // ========================================
  // SET DEFAULT ADDRESS
  // ========================================

  const makeDefaultAddress = useCallback(
    (id: string) => {
      return executeOperation(
        (currentUserId) =>
          setCustomerDefaultAddress(
            id,
            currentUserId
          )
      );
    },
    [executeOperation]
  );

  // ========================================
  // CLEAR ERROR
  // ========================================

  const clearError = useCallback(() => {
    setError(null);
  }, []);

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
    clearError,
  };
}