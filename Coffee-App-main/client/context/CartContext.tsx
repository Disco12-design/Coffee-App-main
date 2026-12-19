import { dummyCart } from "@/assets/assets";
import { Product } from "../constants/types";
import { createContext, ReactNode, useContext, useEffect, useState } from "react";

export type CartItem = {
  id: string;
  productId: string;
  product: Product;
  quantity: number;
  size: string;
  price: number;
};

type CartContextType = {
  cartItems: CartItem[];

  addToCart: (
    product: Product,
    size: string
  ) => Promise<void>;

  removeFromCart: (
    productId: string,
    size: string
  ) => Promise<void>;

  updateQuantity: (
    productId: string,
    quantity: number,
    size: string
  ) => Promise<void>;

  changeQuantity: (
    productId: string,
    delta: number,
    size: string
  ) => Promise<void>;

  clearCart: () => Promise<void>;

  cartTotal: number;
  itemCount: number;
  isLoading: boolean;
};

const CartContext = createContext<CartContextType | undefined>(
  undefined
);

export function CartProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const fetchCart = async () => {
    setIsLoading(true);

    const serverCart = dummyCart;

    const mappedItems: CartItem[] = serverCart.items.map(
      (item: any) => ({
        id: `${item.product.id}:${item.size ?? "M"}`,
        productId: item.product.id,
        product: item.product,
        quantity: item.quantity,
        size: item?.size || "M",
        price: item.price,
      })
    );

    setCartItems(mappedItems);
    setIsLoading(false);
  };

  useEffect(() => {
    fetchCart();
  }, []);

  const addToCart = async (
    product: Product,
    size: string
  ) => {
    setCartItems((items) => {
      const current = items.find(
        (item) => item.productId === product.id && item.size === size
      );

      if (current) {
        return items.map((item) =>
          item.id === current.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [
        ...items,
        {
          id: `${product.id}:${size}`,
          productId: product.id,
          product,
          quantity: 1,
          size,
          price: product.price,
        },
      ];
    });
  };

  const removeFromCart = async (
    productId: string,
    size: string
  ) => {
    setCartItems((items) =>
      items.filter(
        (item) => item.productId !== productId || item.size !== size
      )
    );
  };

  const updateQuantity = async (
    productId: string,
    quantity: number,
    size: string = "M"
  ) => {
    setCartItems((items) =>
      quantity <= 0
        ? items.filter(
            (item) => item.productId !== productId || item.size !== size
          )
        : items.map((item) =>
            item.productId === productId && item.size === size
              ? { ...item, quantity }
              : item
          )
    );
  };

  const changeQuantity = async (
    productId: string,
    delta: number,
    size: string = "M"
  ) => {
    setCartItems((items) =>
      items.flatMap((item) => {
        if (item.productId !== productId || item.size !== size) {
          return [item];
        }

        const nextQuantity = item.quantity + delta;
        return nextQuantity <= 0
          ? []
          : [{ ...item, quantity: nextQuantity }];
      })
    );
  };

  const clearCart = async () => {
    setCartItems([]);
  };

  const cartTotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const itemCount = cartItems.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        changeQuantity,
        clearCart,
        cartTotal,
        itemCount,
        isLoading,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);

  if (context === undefined) {
    throw new Error(
      "useCart must be used within a CartProvider"
    );
  }

  return context;
}
