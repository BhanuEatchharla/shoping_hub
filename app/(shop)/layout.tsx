import Footer from "@/components/layout/Footer";

import ShopShell from "@/components/layout/ShopShell";

export default function ShopLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <ShopShell footer={<Footer />}>{children}</ShopShell>;
}
