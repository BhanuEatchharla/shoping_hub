import type {
  OrderStatus,
} from "@/store/slices/orderSlice";

interface OrderStatusBadgeProps {
  status: OrderStatus;
}

const statusStyles: Record<OrderStatus, string> = {
  Confirmed:
    "bg-[#dce9cf] text-[#15552e]",

  Processing:
    "bg-amber-100 text-amber-800",

  Shipped:
    "bg-blue-100 text-blue-800",

  Delivered:
    "bg-green-100 text-green-800",

  Cancelled:
    "bg-red-100 text-red-700",
};

export default function OrderStatusBadge({
  status,
}: OrderStatusBadgeProps) {
  return (
    <span
      className={`
        inline-flex
        items-center
        justify-center
        rounded-full
        px-5 py-1.5
        text-sm
        font-semibold
        whitespace-nowrap
        md:text-base
        ${statusStyles[status]}
      `}
    >
      {status}
    </span>
  );
}