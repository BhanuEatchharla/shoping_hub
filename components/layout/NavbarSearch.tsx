"use client";

import { useState } from "react";

import {
  usePathname,
  useRouter,
  useSearchParams,
} from "next/navigation";

import SearchBar from "@/components/common/SearchBar";

export default function NavbarSearch() {
  const searchParams = useSearchParams();

  const query = searchParams.get("q") ?? "";

  // Re-mount the form when the URL query changes so the
  // input always reflects the current search.
  return <NavbarSearchForm key={query} initialQuery={query} />;
}

function NavbarSearchForm({
  initialQuery,
}: {
  initialQuery: string;
}) {
  const router = useRouter();

  const pathname = usePathname();

  const [value, setValue] = useState(initialQuery);

  const goToResults = (search: string) => {
    const trimmed = search.trim();

    const url = trimmed
      ? `/products?q=${encodeURIComponent(trimmed)}`
      : "/products";

    if (pathname === "/products") {
      router.replace(url, { scroll: false });
    } else {
      router.push(url);
    }
  };

  const handleChange = (next: string) => {
    setValue(next);

    // Clearing the box resets the product list.
    if (!next && pathname === "/products") {
      goToResults("");
    }
  };

  return (
    <form
      role="search"
      onSubmit={(event) => {
        event.preventDefault();
        goToResults(value);
      }}
      className="w-full"
    >
      <SearchBar
        compact
        value={value}
        onChange={handleChange}
        placeholder="Search products"
      />
    </form>
  );
}

export function NavbarSearchFallback() {
  return (
    <div className="h-[46px] w-full rounded-xl border border-border" />
  );
}
