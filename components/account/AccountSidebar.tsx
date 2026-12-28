"use client";

import Link from "next/link";

import {
  usePathname,
  useRouter,
} from "next/navigation";

import {
  UserRound,
  Package,
  LogOut,
} from "lucide-react";

import {
  useAppDispatch,
  useAppSelector,
} from "@/store/hooks";

import { logout } from "@/store/slices/authSlice";

const menuItems = [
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

export default function AccountSidebar() {
  const router = useRouter();

  const pathname = usePathname();

  const dispatch = useAppDispatch();

  const user = useAppSelector(
    (state) => state.auth.user
  );

  // Generate user initials

  const getInitials = (name: string) => {
    return name
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((word) => word.charAt(0))
      .join("")
      .toUpperCase();
  };

  const initials = user?.name
    ? getInitials(user.name)
    : "U";

  // Logout functionality

  const handleLogout = () => {
    dispatch(logout());

    router.replace("/login");
  };

  return (
    <aside
      className="
        w-full
        border-b border-neutral-300
        bg-background
        px-5 py-7
        lg:w-[300px]
        lg:shrink-0
        lg:border-r
        lg:border-b-0
        lg:px-6
        lg:py-10
        xl:w-[340px]
      "
    >
      {/* Profile Information */}

      <div className="flex flex-col items-center">

        {/* Profile Initials */}

        <div
          className="
            flex h-24 w-24
            items-center
            justify-center
            rounded-full
            bg-secondary
            font-heading
            text-4xl
            font-bold
            text-primary
            lg:h-28 lg:w-28
            lg:text-5xl
          "
        >
          {initials}
        </div>

        {/* User Name */}

        <h2
          className="
            mt-4
            max-w-full
            text-center
            font-heading
            text-2xl
            font-bold
            break-words
            text-foreground
            lg:text-3xl
          "
        >
          {user?.name || "Customer"}
        </h2>
      </div>

      {/* Sidebar Navigation */}

      <nav
        aria-label="Account navigation"
        className="
          mt-8
          flex flex-wrap
          justify-center
          gap-2
          lg:mt-12
          lg:flex-col
          lg:gap-3
        "
      >
        {menuItems.map((item) => {
          const Icon = item.icon;

          const isActive =
            pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={
                isActive ? "page" : undefined
              }
              className={`
                flex items-center
                gap-3
                rounded-xl
                px-4 py-3
                text-sm
                transition-all
                duration-300
                lg:gap-5
                lg:px-5
                lg:py-4
                lg:text-xl
                ${
                  isActive
                    ? "bg-secondary font-semibold text-primary"
                    : "text-foreground hover:bg-secondary/50"
                }
              `}
            >
              <Icon
                size={25}
                strokeWidth={1.6}
              />

              <span>{item.name}</span>
            </Link>
          );
        })}

        {/* Logout Button */}

        <button
          type="button"
          onClick={handleLogout}
          className="
            flex items-center
            gap-3
            rounded-xl
            px-4 py-3
            text-sm text-foreground
            transition-all
            duration-300
            hover:bg-red-50
            hover:text-red-600
            lg:gap-5
            lg:px-5 lg:py-4
            lg:text-xl
          "
        >
          <LogOut
            size={25}
            strokeWidth={1.6}
          />

          <span>Log out</span>
        </button>
      </nav>
    </aside>
  );
}