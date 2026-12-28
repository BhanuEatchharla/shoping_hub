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

  const [loading, setLoading] =
    useState(false);

  const [saving, setSaving] =
    useState(false);

  const [error, setError] =
    useState<string | null>(null);

  // Retrieve profile from Supabase

  const fetchProfile = useCallback(
    async (signal?: AbortSignal) => {
      try {
        setLoading(true);

        setError(null);

        const profile =
          await getCustomerProfile();

        if (signal?.aborted) {
          return false;
        }

        // Update Redux profile

        dispatch(
          updateReduxProfile({
            name: profile.full_name,

            email: profile.email,

            phone: profile.phone,
          })
        );

        return true;
      } catch (error) {
        if (!signal?.aborted) {
          console.error(
            "Profile fetch failed:",
            error
          );

          setError(
            error instanceof Error
              ? error.message
              : "Unable to load profile."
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

  // Update profile in Supabase

  const saveProfile = async (
    profileData: UpdateProfileData
  ): Promise<boolean> => {
    try {
      setSaving(true);

      setError(null);

      const updatedProfile =
        await updateCustomerProfile(
          profileData
        );

      // Update Redux using database response

      dispatch(
        updateReduxProfile({
          name: updatedProfile.full_name,

          email: updatedProfile.email,

          phone: updatedProfile.phone,
        })
      );

      return true;
    } catch (error) {
      console.error(
        "Profile update failed:",
        error
      );

      setError(
        error instanceof Error
          ? error.message
          : "Unable to update profile."
      );

      return false;
    } finally {
      setSaving(false);
    }
  };

  return {
    user,
    loading,
    saving,
    error,
    fetchProfile,
    saveProfile,
  };
}