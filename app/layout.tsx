import type { Metadata } from "next";

import "./globals.css";

import StoreProvider from "@/store/Provider";

export const metadata: Metadata = {
  title: "Shopify | Everyday, elevated.",

  description:
    "Explore thoughtfully designed everyday essentials for modern life.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-background text-foreground antialiased">
        <StoreProvider>
          {children}
        </StoreProvider>
      </body>
    </html>
  );
}