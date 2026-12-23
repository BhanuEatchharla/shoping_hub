import Image from "next/image";
import Link from "next/link";
import { cacheLife } from "next/cache";

import {
  ArrowUp,
  CreditCard,
  Headset,
  Mail,
  MapPin,
  Phone,
  RotateCcw,
  ShieldCheck,
  Truck,
} from "lucide-react";

import NewsletterForm from "./NewsletterForm";

async function getCurrentYear() {
  "use cache";
  cacheLife("max");
  return new Date().getFullYear();
}

const features = [
  {
    icon: Truck,
    title: "Free Shipping",
    description: "On all orders over $50",
  },
  {
    icon: RotateCcw,
    title: "Easy Returns",
    description: "30-day hassle-free returns",
  },
  {
    icon: ShieldCheck,
    title: "Secure Payment",
    description: "100% protected checkout",
  },
  {
    icon: Headset,
    title: "24/7 Support",
    description: "We're here to help anytime",
  },
];

const linkGroups = [
  {
    title: "Shop",
    links: [
      { name: "Home", href: "/" },
      { name: "All Products", href: "/products" },
      { name: "My Cart", href: "/cart" },
      { name: "Checkout", href: "/checkout" },
    ],
  },
  {
    title: "My Account",
    links: [
      { name: "Profile", href: "/my-account" },
      { name: "My Orders", href: "/my-orders" },
      { name: "Track Order", href: "/my-orders" },
      { name: "Saved Addresses", href: "/my-account" },
    ],
  },
  {
    title: "Help",
    links: [
      { name: "Shipping Info", href: "#" },
      { name: "Returns & Refunds", href: "#" },
      { name: "FAQs", href: "#" },
      { name: "Contact Us", href: "#" },
    ],
  },
];

const contactInfo = [
  { icon: MapPin, text: "123 Market Street, San Francisco, CA" },
  { icon: Phone, text: "+1 (555) 123-4567" },
  { icon: Mail, text: "support@shop.com" },
];

// lucide-react no longer ships brand icons, so these are inline SVGs.
const socialLinks = [
  {
    name: "Instagram",
    href: "#",
    path: "M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.72 3.72 0 0 1-1.38-.9 3.72 3.72 0 0 1-.9-1.38c-.16-.42-.36-1.06-.41-2.23C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41C8.42 2.17 8.8 2.16 12 2.16M12 0C8.74 0 8.33.01 7.05.07 5.78.13 4.9.33 4.14.63c-.79.3-1.46.72-2.12 1.38A5.86 5.86 0 0 0 .63 4.14C.33 4.9.13 5.78.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.06 1.27.26 2.15.56 2.91.3.79.72 1.46 1.38 2.12.66.66 1.33 1.08 2.12 1.38.76.3 1.64.5 2.91.56C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c1.27-.06 2.15-.26 2.91-.56a5.86 5.86 0 0 0 2.12-1.38 5.86 5.86 0 0 0 1.38-2.12c.3-.76.5-1.64.56-2.91.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.06-1.27-.26-2.15-.56-2.91a5.86 5.86 0 0 0-1.38-2.12A5.86 5.86 0 0 0 19.86.63C19.1.33 18.22.13 16.95.07 15.67.01 15.26 0 12 0Zm0 5.84a6.16 6.16 0 1 0 0 12.32 6.16 6.16 0 0 0 0-12.32ZM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm6.4-11.85a1.44 1.44 0 1 0 0 2.88 1.44 1.44 0 0 0 0-2.88Z",
  },
  {
    name: "Facebook",
    href: "#",
    path: "M24 12.07C24 5.41 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.04V9.41c0-3.02 1.8-4.7 4.54-4.7 1.31 0 2.68.24 2.68.24v2.97h-1.5c-1.5 0-1.96.93-1.96 1.89v2.26h3.32l-.53 3.5h-2.8V24C19.62 23.1 24 18.1 24 12.07Z",
  },
  {
    name: "X",
    href: "#",
    path: "M18.9 1.15h3.68l-8.04 9.19L24 22.85h-7.4l-5.8-7.58-6.64 7.58H.48l8.6-9.83L0 1.15h7.59l5.24 6.93 6.07-6.93Zm-1.29 19.5h2.04L6.48 3.24H4.3l13.31 17.41Z",
  },
  {
    name: "YouTube",
    href: "#",
    path: "M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.5A3.02 3.02 0 0 0 .5 6.19C0 8.07 0 12 0 12s0 3.93.5 5.81a3.02 3.02 0 0 0 2.12 2.14c1.88.5 9.38.5 9.38.5s7.5 0 9.38-.5a3.02 3.02 0 0 0 2.12-2.14C24 15.93 24 12 24 12s0-3.93-.5-5.81ZM9.55 15.57V8.43L15.82 12l-6.27 3.57Z",
  },
];

const paymentMethods = ["Visa", "Mastercard", "PayPal", "Amex", "Apple Pay"];

export default async function Footer() {
  const year = await getCurrentYear();

  return (
    <footer className="mt-auto w-full">
      {/* Store benefits */}
      <div className="border-t border-border/40 bg-secondary/40">
        <div className="mx-auto grid max-w-[1600px] grid-cols-2 gap-6 px-5 py-8 md:px-10 lg:grid-cols-4">
          {features.map(({ icon: Icon, title, description }) => (
            <div key={title} className="flex items-center gap-4">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-primary text-white">
                <Icon size={22} strokeWidth={1.75} />
              </span>

              <div>
                <p className="text-sm font-semibold text-foreground md:text-base">
                  {title}
                </p>
                <p className="text-xs text-text-secondary md:text-sm">
                  {description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Main footer */}
      <div className="bg-primary text-white">
        <div className="mx-auto max-w-[1600px] px-5 md:px-10">
          {/* Newsletter */}
          <div className="flex flex-col gap-6 border-b border-white/15 py-10 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl">
              <h3 className="font-heading text-2xl md:text-3xl">
                Join our newsletter
              </h3>
              <p className="mt-2 text-sm text-white/70 md:text-base">
                Get 10% off your first order, plus early access to new
                arrivals and exclusive deals.
              </p>
            </div>

            <div className="w-full lg:max-w-md">
              <NewsletterForm />
            </div>
          </div>

          {/* Links */}
          <div className="grid grid-cols-2 gap-10 py-12 md:grid-cols-3 lg:grid-cols-12">
            <div className="col-span-2 md:col-span-3 lg:col-span-4">
              <Link href="/" className="inline-block rounded-lg bg-background px-3 py-2">
                <Image
                  src="/images/logo.png"
                  alt="Shopify"
                  width={140}
                  height={45}
                  className="h-auto w-[140px]"
                />
              </Link>

              <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/70">
                Thoughtfully curated essentials for everyday living. Quality
                products, honest prices, delivered to your door.
              </p>

              <ul className="mt-6 space-y-3">
                {contactInfo.map(({ icon: Icon, text }) => (
                  <li
                    key={text}
                    className="flex items-center gap-3 text-sm text-white/80"
                  >
                    <Icon size={16} className="shrink-0 text-secondary" />
                    {text}
                  </li>
                ))}
              </ul>
            </div>

            {linkGroups.map((group) => (
              <div key={group.title} className="lg:col-span-2">
                <h4 className="text-sm font-semibold uppercase tracking-wider text-secondary">
                  {group.title}
                </h4>

                <ul className="mt-5 space-y-3">
                  {group.links.map((link) => (
                    <li key={link.name}>
                      <Link
                        href={link.href}
                        className="text-sm text-white/75 transition-colors hover:text-white"
                      >
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            {/* Social */}
            <div className="col-span-2 md:col-span-3 lg:col-span-2">
              <h4 className="text-sm font-semibold uppercase tracking-wider text-secondary">
                Follow Us
              </h4>

              <div className="mt-5 flex flex-wrap gap-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    aria-label={social.name}
                    className="flex size-10 items-center justify-center rounded-full border border-white/25 text-white transition-all hover:-translate-y-0.5 hover:border-white hover:bg-white hover:text-primary"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="size-4"
                      aria-hidden="true"
                    >
                      <path d={social.path} />
                    </svg>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="flex flex-col gap-5 border-t border-white/15 py-6 md:flex-row md:items-center md:justify-between">
            <p className="text-sm text-white/70">
              © {year} Shopify. All rights reserved.
            </p>

            <div className="flex flex-wrap items-center gap-2">
              <CreditCard size={18} className="mr-1 text-white/70" />
              {paymentMethods.map((method) => (
                <span
                  key={method}
                  className="rounded-md bg-white/10 px-2.5 py-1 text-xs font-medium text-white/85"
                >
                  {method}
                </span>
              ))}
            </div>

            <a
              href="#top"
              className="group flex items-center gap-2 self-start text-sm font-semibold text-white transition-opacity hover:opacity-80 md:self-auto"
            >
              Back to top
              <span className="flex size-8 items-center justify-center rounded-full bg-white text-primary transition-transform group-hover:-translate-y-0.5">
                <ArrowUp size={16} />
              </span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
