"use client";

import {
  useEffect,
  useState,
  type ReactNode,
} from "react";

import { useRouter } from "next/navigation";

import { LoaderCircle } from "lucide-react";

import Navbar from "@/components/layout/Navbar";

import { useAppSelector } from "@/store/hooks";

import { useProfile } from "@/hooks/useProfile";

import { useAddresses } from "@/hooks/useAddresses";

interface ShopShellProps {
  children: ReactNode;
  footer: ReactNode;
}

export default function ShopShell({
  children,
  footer,
}: ShopShellProps) {
  const router = useRouter();

  const isAuthenticated = useAppSelector(
    (state) => state.auth.isAuthenticated
  );

  const userId = useAppSelector(
    (state) => state.auth.user?.id
  );

  const {
    fetchProfile,
    error: profileError,
  } = useProfile();

  const {
    fetchAddresses,
    error: addressError,
  } = useAddresses();

  const [readyUserId, setReadyUserId] =
    useState<string | null>(null);

  const [retryCount, setRetryCount] =
    useState(0);

  // ========================================
  // INITIALIZE AUTHENTICATED CUSTOMER
  // ========================================

  useEffect(() => {
    if (!isAuthenticated || !userId) {
      router.replace("/login");

      return;
    }

    const controller = new AbortController();

    const initializeCustomer = async () => {
      await Promise.allSettled([
        fetchProfile(controller.signal),

        fetchAddresses(controller.signal),
      ]);

      if (!controller.signal.aborted) {
        setReadyUserId(userId);
      }
    };

    void initializeCustomer();

    return () => {
      controller.abort();
    };
  }, [
    isAuthenticated,
    userId,
    router,
    fetchProfile,
    fetchAddresses,
    retryCount,
  ]);

  // ========================================
  // REDIRECT UNAUTHENTICATED USER
  // ========================================

  if (!isAuthenticated || !userId) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <p className="text-lg text-primary">
          Opening login...
        </p>
      </div>
    );
  }

  // ========================================
  // LOADING CUSTOMER INFORMATION
  // ========================================

  if (readyUserId !== userId) {
    return (
      <div
        role="status"
        className="flex min-h-screen flex-col items-center justify-center gap-4 bg-background"
      >
        <LoaderCircle
          size={42}
          className="animate-spin text-primary"
        />

        <p className="text-lg text-text-secondary">
          Loading customer information...
        </p>
      </div>
    );
  }

  // ========================================
  // SHOP LAYOUT
  // ========================================

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Navbar />

      {/* Profile and address errors */}

      {(profileError || addressError) && (
        <div
          role="alert"
          className="flex flex-wrap items-center justify-center gap-4 bg-red-50 px-5 py-3 text-sm text-red-700"
        >
          <div>
            {profileError && (
              <p>{profileError}</p>
            )}

            {addressError && (
              <p>{addressError}</p>
            )}
          </div>

          <button
            type="button"
            onClick={() => {
              setReadyUserId(null);

              setRetryCount(
                (previous) => previous + 1
              );
            }}
            className="font-semibold underline"
          >
            Retry
          </button>
        </div>
      )}

      {/* Page Content */}

      <main className="flex-1">
        {children}
      </main>

      {/* Footer */}

      {footer}
    </div>
  );
}