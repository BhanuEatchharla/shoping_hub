"use client";

import {
  useCallback,
  useState,
} from "react";

import {
  useAppDispatch,
  useAppSelector,
} from "@/store/hooks";

import {
  updateProfile as updateReduxProfile,
} from "@/store/slices/authSlice";

import {
  getCustomerProfile,
  updateCustomerProfile,
  type UpdateProfileData,
} from "@/services/profile.service";

export function useProfile() {
  const dispatch = useAppDispatch();

  const user = useAppSelector(
    (state) => state.auth.user
  );

  const isAuthenticated = useAppSelector(
    (state) => state.auth.isAuthenticated
  );

  const userId = user?.id;

  const [loading, setLoading] =
    useState(false);

  const [saving, setSaving] =
    useState(false);

  const [error, setError] =
    useState<string | null>(null);

  // ========================================
  // FETCH AUTHENTICATED CUSTOMER PROFILE
  // ========================================

  const fetchProfile = useCallback(
    async (
      signal?: AbortSignal
    ): Promise<boolean> => {
      if (!isAuthenticated || !userId) {
        return false;
      }

      try {
        setLoading(true);

        setError(null);

        const profile =
          await getCustomerProfile(userId);

        if (
          signal?.aborted ||
          profile.id !== userId
        ) {
          return false;
        }

        dispatch(
          updateReduxProfile({
            id: profile.id,

            name: profile.full_name,

            email: profile.email,

            phone: profile.phone,
          })
        );

        return true;
      } catch (error) {
        if (!signal?.aborted) {
          const message =
            error instanceof Error
              ? error.message
              : "Unable to load profile.";

          console.error(
            "Profile fetch failed:",
            message
          );

          setError(message);
        }

        return false;
      } finally {
        if (!signal?.aborted) {
          setLoading(false);
        }
      }
    },
    [
      dispatch,
      isAuthenticated,
      userId,
    ]
  );

  // ========================================
  // UPDATE AUTHENTICATED CUSTOMER PROFILE
  // ========================================

  const saveProfile = useCallback(
    async (
      profileData: UpdateProfileData
    ): Promise<boolean> => {
      if (!isAuthenticated || !userId) {
        setError(
          "Please log in to update your profile."
        );

        return false;
      }

      try {
        setSaving(true);

        setError(null);

        const updatedProfile =
          await updateCustomerProfile(
            profileData,
            userId
          );

        if (updatedProfile.id !== userId) {
          return false;
        }

        dispatch(
          updateReduxProfile({
            id: updatedProfile.id,

            name: updatedProfile.full_name,

            email: updatedProfile.email,

            phone: updatedProfile.phone,
          })
        );

        return true;
      } catch (error) {
        const message =
          error instanceof Error
            ? error.message
            : "Unable to update profile.";

        console.error(
          "Profile update failed:",
          message
        );

        setError(message);

        return false;
      } finally {
        setSaving(false);
      }
    },
    [
      dispatch,
      isAuthenticated,
      userId,
    ]
  );

  return {
    user,
    loading,
    saving,
    error,
    fetchProfile,
    saveProfile,
  };
}