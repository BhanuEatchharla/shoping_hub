"use client";

import { useEffect } from "react";

import { useRouter } from "next/navigation";

import { useAppSelector } from "@/store/hooks";

/**
 * Client-side auth guard for the shop.
 *
 * Children are always rendered (only hidden while unauthenticated) so that
 * Next.js can prerender and validate every segment for instant navigation.
 * Auth state lives in browser storage, so it is unknown during prerendering.
 */
export default function AuthGuard({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();

  const isAuthenticated = useAppSelector(
    (state) => state.auth.isAuthenticated
  );

  useEffect(() => {
    if (!isAuthenticated) {
      router.replace("/login");
    }
  }, [isAuthenticated, router]);

  return (
    <>
      {!isAuthenticated && (
        <div className="flex min-h-screen items-center justify-center bg-background">
          <p className="text-lg text-primary">
            Opening login...
          </p>
        </div>
      )}

      <div
        className={
          isAuthenticated
            ? "flex min-h-screen flex-col bg-background"
            : "hidden"
        }
      >
        {children}
      </div>
    </>
  );
}
