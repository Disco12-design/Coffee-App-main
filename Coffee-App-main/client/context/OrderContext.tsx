import { dummyOrders } from "@/assets/assets";
import { Address, Order } from "../constants/types";
import { CartItem } from "./CartContext";
import { createContext, ReactNode, useContext, useState } from "react";

type OrderContextType = {
  orders: Order[];
  placeOrder: (items: CartItem[], address: Address, shippingCost: number) => void;
};

const OrderContext = createContext<OrderContextType | undefined>(undefined);

export function OrderProvider({ children }: { children: ReactNode }) {
  const [orders, setOrders] = useState<Order[]>(dummyOrders as Order[]);

  const placeOrder = (items: CartItem[], address: Address, shippingCost: number) => {
    const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const now = new Date();
    const timestamp = now.getTime();

    const newOrder: Order = {
      _id: `order-${timestamp}`,
      user: "current-user",
      orderNumber: `ORD-${timestamp}`,
      items: items.map((item) => ({
        product: item.product,
        name: item.product.name,
        quantity: item.quantity,
        price: item.price,
        size: item.size,
      })),
      shippingAddress: {
        street: address.street,
        city: address.city,
        state: address.province,
        zipCode: address.zipCode,
        country: address.country,
      },
      paymentMethod: "cash",
      paymentStatus: "pending",
      orderStatus: "placed",
      subtotal,
      shippingCost,
      tax: 0,
      totalAmount: subtotal + shippingCost,
      createdAt: now.toISOString(),
    };

    setOrders((currentOrders) => [newOrder, ...currentOrders]);
  };

  return (
    <OrderContext.Provider value={{ orders, placeOrder }}>
      {children}
    </OrderContext.Provider>
  );
}

export function useOrders() {
  const context = useContext(OrderContext);
  if (!context) throw new Error("useOrders must be used within an OrderProvider");
  return context;
}
