"use client";

import {
  useEffect,
  useRef,
  useState,
} from "react";

import Image from "next/image";

import Link from "next/link";

import {
  usePathname,
  useRouter,
} from "next/navigation";

import {
  UserRound,
  ShoppingBag,
  ChevronDown,
  LogOut,
  Package,
  Menu,
  X,
} from "lucide-react";

import {
  useAppDispatch,
  useAppSelector,
} from "@/store/hooks";

import { logout } from "@/store/slices/authSlice";

import { getCartCount } from "@/lib/cartUtils";

const navigationLinks = [
  {
    name: "Home",
    href: "/",
  },
  {
    name: "Products",
    href: "/products",
  },
];

const accountLinks = [
  {
    name: "My Account",
    href: "/my-account",
    icon: UserRound,
  },
  {
    name: "My Orders",
    href: "/my-orders",
    icon: Package,
  },
];

// Below Tailwind's `sm` breakpoint the account menu is a bottom sheet.
const MOBILE_QUERY = "(max-width: 639px)";

export default function Navbar() {
  const router = useRouter();

  const pathname = usePathname();

  const dispatch = useAppDispatch();

  const [isDropdownOpen, setIsDropdownOpen] =
    useState(false);

  const [isMenuOpen, setIsMenuOpen] =
    useState(false);

  const accountRef = useRef<HTMLDivElement>(null);

  const user = useAppSelector(
    (state) => state.auth.user
  );

  const cartCount = useAppSelector(
    (state) => getCartCount(state.cart.items)
  );

  const firstName = user?.name.split(" ")[0] ?? "";

  const initial =
    user?.name.trim().charAt(0).toUpperCase() || "";

  // Close the account menu on outside click or Escape.

  useEffect(() => {
    if (!isDropdownOpen && !isMenuOpen) {
      return;
    }

    const handlePointerDown = (
      event: PointerEvent
    ) => {
      if (
        accountRef.current &&
        !accountRef.current.contains(
          event.target as Node
        )
      ) {
        setIsDropdownOpen(false);
      }
    };

    const handleKeyDown = (
      event: KeyboardEvent
    ) => {
      if (event.key === "Escape") {
        setIsDropdownOpen(false);

        setIsMenuOpen(false);
      }
    };

    document.addEventListener(
      "pointerdown",
      handlePointerDown
    );

    document.addEventListener(
      "keydown",
      handleKeyDown
    );

    return () => {
      document.removeEventListener(
        "pointerdown",
        handlePointerDown
      );

      document.removeEventListener(
        "keydown",
        handleKeyDown
      );
    };
  }, [isDropdownOpen, isMenuOpen]);

  // Stop the page scrolling behind the mobile bottom sheet.

  useEffect(() => {
    if (
      !isDropdownOpen ||
      !window.matchMedia(MOBILE_QUERY).matches
    ) {
      return;
    }

    const previous = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previous;
    };
  }, [isDropdownOpen]);

  const closeAll = () => {
    setIsDropdownOpen(false);

    setIsMenuOpen(false);
  };

  const handleLogout = () => {
    dispatch(logout());

    closeAll();

    router.replace("/login");
  };

  const isActive = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }

    return (
      pathname === href ||
      pathname.startsWith(`${href}/`)
    );
  };

  return (
    <header
      id="top"
      className="relative z-40 bg-white"
    >
      <div className="mx-auto max-w-[1600px] px-4 sm:px-6 md:px-10">
        <div className="flex items-center justify-between gap-3 py-3 sm:py-4">
          {/* Left: menu toggle (mobile) + logo */}

          <div className="flex min-w-0 flex-1 items-center gap-2 md:flex-none">
            <button
              type="button"
              aria-label={
                isMenuOpen
                  ? "Close menu"
                  : "Open menu"
              }
              aria-expanded={isMenuOpen}
              aria-controls="mobile-nav"
              onClick={() => {
                setIsMenuOpen((previous) => !previous);

                setIsDropdownOpen(false);
              }}
              className="
                -ml-2 flex size-10 shrink-0
                items-center justify-center
                rounded-full
                transition-colors
                hover:bg-secondary/60
                md:hidden
              "
            >
              {isMenuOpen ? (
                <X size={24} strokeWidth={1.8} />
              ) : (
                <Menu size={24} strokeWidth={1.8} />
              )}
            </button>

            <Link
              href="/"
              onClick={closeAll}
              className="shrink-0"
            >
              <Image
                src="/images/logo.png"
                alt="Shopify"
                width={180}
                height={58}
                priority
                className="h-auto w-24 min-[375px]:w-28 sm:w-36 lg:w-44"
              />
            </Link>
          </div>

          {/* Center: navigation (tablet and up) */}

          <nav
            aria-label="Main"
            className="hidden items-center justify-center gap-8 md:flex lg:gap-14"
          >
            {navigationLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={
                  isActive(link.href)
                    ? "page"
                    : undefined
                }
                className={`
                  relative pb-2
                  text-base
                  transition-colors
                  duration-300
                  hover:text-primary
                  lg:text-xl
                  ${
                    isActive(link.href)
                      ? "font-semibold"
                      : "font-medium"
                  }
                `}
              >
                {link.name}

                <span
                  className={`
                    absolute bottom-0 left-0
                    h-[3px]
                    rounded-full
                    bg-primary
                    transition-all
                    duration-300
                    ${
                      isActive(link.href)
                        ? "w-full"
                        : "w-0"
                    }
                  `}
                />
              </Link>
            ))}
          </nav>

          {/* Right: account + cart */}

          <div className="flex flex-1 items-center justify-end gap-1 sm:gap-3 md:flex-none lg:gap-6">
            {/* Account Dropdown */}

            <div
              ref={accountRef}
              className="relative"
            >
              <button
                type="button"
                aria-label="Account menu"
                aria-haspopup="true"
                aria-expanded={isDropdownOpen}
                aria-controls="account-menu"
                onClick={() => {
                  setIsDropdownOpen(
                    (previous) => !previous
                  );

                  setIsMenuOpen(false);
                }}
                className="
                  flex items-center gap-2
                  rounded-full
                  p-1 sm:pr-2
                  transition-colors
                  hover:bg-secondary/60
                  hover:text-primary
                "
              >
                <span
                  aria-hidden="true"
                  className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-semibold text-white sm:size-9"
                >
                  {initial || (
                    <UserRound
                      size={18}
                      strokeWidth={1.8}
                    />
                  )}
                </span>

                <span className="hidden max-w-28 truncate text-base font-medium lg:block lg:text-lg">
                  {firstName}
                </span>

                <ChevronDown
                  size={18}
                  className={`
                    hidden sm:block
                    transition-transform
                    duration-300
                    ${
                      isDropdownOpen
                        ? "rotate-180"
                        : ""
                    }
                  `}
                />
              </button>

              {isDropdownOpen && (
                <>
                  {/* Backdrop (mobile bottom sheet only) */}

                  <div
                    aria-hidden="true"
                    onClick={() =>
                      setIsDropdownOpen(false)
                    }
                    className="fixed inset-0 z-40 bg-black/40 sm:hidden"
                  />

                  {/* Menu: bottom sheet on phones, dropdown from sm up */}

                  <div
                    id="account-menu"
                    className="
                      fixed inset-x-0 bottom-0 z-50
                      max-h-[85dvh] overflow-y-auto
                      rounded-t-3xl
                      border-t border-neutral-200
                      bg-white
                      p-3
                      pb-[calc(0.75rem+env(safe-area-inset-bottom))]
                      shadow-2xl
                      sm:absolute sm:inset-x-auto
                      sm:bottom-auto sm:top-full
                      sm:right-0 sm:mt-3
                      sm:w-64
                      sm:rounded-2xl sm:border
                      sm:p-2 sm:pb-2
                      sm:shadow-xl
                    "
                  >
                    {/* Drag handle (mobile only) */}

                    <div
                      aria-hidden="true"
                      className="mx-auto mb-3 h-1.5 w-12 rounded-full bg-neutral-300 sm:hidden"
                    />

                    {/* User Information */}

                    <div className="mb-2 flex items-center gap-3 border-b border-neutral-200 px-3 pb-4 pt-1 sm:px-4 sm:py-3">
                      <span
                        aria-hidden="true"
                        className="flex size-11 shrink-0 items-center justify-center rounded-full bg-primary text-lg font-semibold text-white sm:hidden"
                      >
                        {initial}
                      </span>

                      <div className="min-w-0">
                        <p className="truncate font-semibold">
                          {user?.name}
                        </p>

                        <p className="mt-0.5 truncate text-sm text-text-secondary">
                          {user?.email}
                        </p>
                      </div>
                    </div>

                    {/* Account Links */}

                    {accountLinks.map((item) => {
                      const Icon = item.icon;

                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={closeAll}
                          className={`
                            flex items-center
                            gap-3 rounded-xl
                            px-4 py-3.5 sm:py-3
                            text-base
                            transition-colors
                            duration-200
                            ${
                              pathname === item.href
                                ? "bg-secondary font-semibold text-primary"
                                : "hover:bg-secondary/50"
                            }
                          `}
                        >
                          <Icon
                            size={21}
                            strokeWidth={1.7}
                          />

                          {item.name}
                        </Link>
                      );
                    })}

                    {/* Logout */}

                    <div className="mt-2 border-t border-neutral-200 pt-2">
                      <button
                        type="button"
                        onClick={handleLogout}
                        className="
                          flex w-full
                          items-center gap-3
                          rounded-xl
                          px-4 py-3.5 sm:py-3
                          text-left
                          text-red-600
                          transition-colors
                          hover:bg-red-50
                        "
                      >
                        <LogOut size={21} />

                        Log out
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Cart */}

            <Link
              href="/cart"
              onClick={closeAll}
              aria-label={`Cart, ${cartCount} ${
                cartCount === 1 ? "item" : "items"
              }`}
              className="
                relative flex items-center gap-2
                whitespace-nowrap
                rounded-full p-2
                transition-colors
                hover:bg-secondary/60
                hover:text-primary
              "
            >
              <ShoppingBag
                size={24}
                strokeWidth={1.7}
                className="lg:size-[26px]"
              />

              {/* Badge on phones */}

              {cartCount > 0 && (
                <span
                  aria-hidden="true"
                  className="absolute right-0 top-0 flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1 text-[11px] font-semibold text-white sm:hidden"
                >
                  {cartCount > 99 ? "99+" : cartCount}
                </span>
              )}

              {/* Text label from sm up */}

              <span
                aria-hidden="true"
                className="hidden text-sm font-medium sm:inline lg:text-lg"
              >
                Cart ({cartCount})
              </span>
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile navigation panel */}

      {isMenuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Main"
          className="border-t border-neutral-200 bg-white px-4 py-2 sm:px-6 md:hidden"
        >
          {navigationLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={closeAll}
              aria-current={
                isActive(link.href)
                  ? "page"
                  : undefined
              }
              className={`
                block rounded-xl
                px-4 py-3
                text-base
                transition-colors
                ${
                  isActive(link.href)
                    ? "bg-secondary font-semibold text-primary"
                    : "font-medium hover:bg-secondary/50"
                }
              `}
            >
              {link.name}
            </Link>
          ))}
        </nav>
      )}

      {/* Shipping Banner */}

      <div className="bg-primary px-4 py-2 text-center text-xs font-semibold tracking-wide text-white sm:py-2.5 sm:text-sm md:py-3 md:text-base lg:text-lg">
        Free shipping on all orders
      </div>
    </header>
  );
}
