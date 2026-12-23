"use client";

import { useState } from "react";
import Link from "next/link";

import {
  ArrowRight,
  LoaderCircle,
  AlertCircle,
} from "lucide-react";

import AccountSidebar from "@/components/account/AccountSidebar";

import OrderCard from "@/components/orders/OrderCard";

import OrderFilter, {
  type OrderFilterValue,
} from "@/components/orders/OrderFilter";

import EmptyOrders from "@/components/orders/EmptyOrders";

import { useMyOrders } from "@/hooks/useMyOrders";

export default function MyOrdersPage() {
  const { orders, loading, error, refetch } =
    useMyOrders();

  const [selectedStatus, setSelectedStatus] =
    useState<OrderFilterValue>("All");

  const filteredOrders =
    selectedStatus === "All"
      ? orders
      : orders.filter(
          (order) => order.status === selectedStatus
        );

  return (
    <div
      className="
        mx-auto flex min-h-[80vh] w-full
        max-w-[1600px] flex-col lg:flex-row
      "
    >
      <AccountSidebar />

      <section
        className="
          animate-fade-up min-w-0 flex-1
          px-5 py-8 md:px-8
          lg:px-10 lg:py-10
        "
      >
        {/* Page heading */}

        <div
          className="
            mb-8 flex flex-col gap-5
            sm:flex-row sm:items-center
            sm:justify-between
          "
        >
          <h1
            className="
              font-heading text-4xl
              font-bold tracking-tight
              md:text-5xl xl:text-6xl
            "
          >
            My Orders
          </h1>

          <OrderFilter
            value={selectedStatus}
            onChange={setSelectedStatus}
          />
        </div>

        {/* Loading */}

        {loading && (
          <div
            className="
              flex min-h-60 flex-col
              items-center justify-center gap-4
            "
          >
            <LoaderCircle
              size={40}
              className="animate-spin text-primary"
            />

            <p className="text-gray-600">
              Loading your orders...
            </p>
          </div>
        )}

        {/* Error */}

        {!loading && error && (
          <div
            role="alert"
            className="
              mb-6 flex flex-col items-center
              gap-4 rounded-xl border
              border-red-200 bg-red-50 p-6
            "
          >
            <AlertCircle
              size={32}
              className="text-red-600"
            />

            <p className="text-center text-red-700">
              {error}
            </p>

            <button
              type="button"
              onClick={() => void refetch()}
              className="
                rounded-lg bg-primary px-6
                py-3 font-semibold text-white
                transition hover:opacity-90
              "
            >
              Retry
            </button>
          </div>
        )}

        {/* Orders list */}

        {!loading && filteredOrders.length > 0 && (
          <div className="space-y-6">
            {filteredOrders.map((order, index) => (
              <OrderCard
                key={order.id}
                order={order}
                defaultExpanded={index === 0}
              />
            ))}
          </div>
        )}

        {/* Empty orders */}

        {!loading &&
          !error &&
          filteredOrders.length === 0 && (
            <EmptyOrders
              isFiltered={selectedStatus !== "All"}
              onReset={() => setSelectedStatus("All")}
            />
          )}

        {/* Continue shopping */}

        {!loading && filteredOrders.length > 0 && (
          <div className="mt-8">
            <Link
              href="/products"
              className="
                inline-flex items-center gap-2
                font-semibold text-primary
                underline underline-offset-4
                transition hover:opacity-80
              "
            >
              Continue shopping

              <ArrowRight size={20} />
            </Link>
          </div>
        )}
      </section>
    </div>
  );
}