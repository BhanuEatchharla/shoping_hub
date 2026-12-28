"use client";

import {
  useEffect,
  useState,
} from "react";

import { useRouter } from "next/navigation";

import { LoaderCircle } from "lucide-react";

import Navbar from "@/components/layout/Navbar";

import { useAppSelector } from "@/store/hooks";

import { useProfile } from "@/hooks/useProfile";

import { useAddresses } from "@/hooks/useAddresses";

// Client-side shell for the shop. `footer` is passed in from the server
// layout so the Footer stays a Server Component (it uses "use cache").
export default function ShopShell({
  children,
  footer,
}: {
  children: React.ReactNode;
  footer: React.ReactNode;
}) {
  const router = useRouter();

  const isAuthenticated = useAppSelector(
    (state) => state.auth.isAuthenticated
  );

  const {
    fetchProfile,
    error: profileError,
  } = useProfile();

  const {
    fetchAddresses,
    error: addressError,
  } = useAddresses();

  const [isReady, setIsReady] =
    useState(false);

  const [retryCount, setRetryCount] =
    useState(0);

  useEffect(() => {
    if (!isAuthenticated) {
      router.replace("/login");

      return;
    }

    const controller = new AbortController();

    const initializeCustomer = async () => {
      setIsReady(false);

      try {
        await Promise.all([
          fetchProfile(controller.signal),

          fetchAddresses(controller.signal),
        ]);
      } finally {
        if (!controller.signal.aborted) {
          setIsReady(true);
        }
      }
    };

    initializeCustomer();

    return () => {
      controller.abort();
    };
  }, [
    isAuthenticated,
    router,
    fetchProfile,
    fetchAddresses,
    retryCount,
  ]);

  if (!isAuthenticated) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <p className="text-lg text-primary">
          Opening login...
        </p>
      </div>
    );
  }

  if (!isReady) {
    return (
      <div
        role="status"
        className="
          flex min-h-screen
          flex-col
          items-center
          justify-center
          gap-4
          bg-background
        "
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

  return (
    <div className="flex min-h-screen flex-col bg-background">

      <Navbar />

      {(profileError || addressError) && (
        <div
          role="alert"
          className="
            flex flex-wrap
            items-center
            justify-center
            gap-4
            bg-red-50
            px-5 py-3
            text-sm text-red-700
          "
        >
          <span>
            {profileError || addressError}
          </span>

          <button
            type="button"
            onClick={() =>
              setRetryCount(
                (previous) => previous + 1
              )
            }
            className="font-semibold underline"
          >
            Retry
          </button>
        </div>
      )}

      <main className="flex-1">
        {children}
      </main>

      {footer}
    </div>
  );
}