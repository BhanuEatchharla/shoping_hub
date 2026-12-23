import { createClient } from "@/lib/supabase/client";
import type { Order } from "@/store/slices/orderSlice";

interface OrderItemRow {
  id: number;
  name: string;
  price: number;
  image: string;
  quantity: number;
}

interface OrderRow {
  id: number;
  order_number: string;
  items: OrderItemRow[];
  subtotal: number;
  shipping: number;
  total: number;
  status: Order["status"];
  created_at: string;
}

export async function getMyOrders(): Promise<Order[]> {
  const supabase = createClient();

  const { data, error } = await supabase
    .from("my_orders")
    .select("*")
    .order("created_at", {
      ascending: false,
    });

  if (error) {
    console.error("Fetch orders error:", error);

    throw new Error(error.message);
  }

  const rows = (data ?? []) as OrderRow[];

  return rows.map((row) => ({
    id: row.order_number,

    items: row.items.map((item) => ({
      id: item.id,
      name: item.name,
      price: Number(item.price),
      image: item.image,
      quantity: item.quantity,
      images: [item.image],
      description: "",
      rating: 0,
      reviews: 0,
    })),

    subtotal: Number(row.subtotal),
    shipping: Number(row.shipping),
    total: Number(row.total),

    status: row.status,

    createdAt: row.created_at,

    // Fictional details for the existing OrderCard.
    shippingAddress: {
      fullName: "Demo Customer",
      email: "demo@example.com",
      phone: "0000000000",
      address: "Demo Address",
      city: "Hyderabad",
      pinCode: "500001",
    },
  }));

  

}

export async function saveMyOrder(
  order: Order
): Promise<void> {
  const supabase = createClient();

  const orderData = {
    order_number: order.id,

    items: order.items.map((item) => ({
      id: item.id,
      name: item.name,
      price: item.price,
      image: item.image,
      quantity: item.quantity,
    })),

    subtotal: order.subtotal,

    shipping: order.shipping,

    status: "Confirmed",
  };

  const { error } = await supabase
    .from("my_orders")
    .insert(orderData);

  if (error) {
    console.error("Supabase order insert error:", {
      message: error.message,
      code: error.code,
      details: error.details,
      hint: error.hint,
    });

    throw new Error(
      `[${error.code}] ${error.message}`
    );
  }

  console.log(
    "Order saved successfully:",
    order.id
  );
}