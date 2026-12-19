import { dummyWishlist } from "@/assets/assets";
import { WishlistContextType, Product } from "../constants/types";
import {createContext,ReactNode,useContext,useEffect,useState,} from "react";

const wishlistContext = createContext<WishlistContextType | undefined>(
  undefined
);

export function WishlistProvider({ children }: { children: ReactNode }) {
  const [wishlist, setWishlist] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchWishlist = async () => {
    setLoading(true);
    setWishlist(dummyWishlist);
    setLoading(false);
  };

  const toggleWishlist = (product: Product) => {
    const exists = wishlist.find((p) => p.id === product.id);

    setWishlist((prev) => {
      if (exists) {
        return prev.filter((p) => p.id !== product.id);
      }

      return [...prev, product];
    });
  };

  const isInWishlist = (productId: string) => {
    return wishlist.some((p) => p.id === productId);
  };

  useEffect(() => {
    fetchWishlist();
  }, []);

  return (
    <wishlistContext.Provider
      value={{
        wishlist,
        loading,
        toggleWishlist,
        isInWishlist,
      }}
    >
      {children}
    </wishlistContext.Provider>
  );
}

export function useWishlist() {
  const context = useContext(wishlistContext);

  if (!context) {
    throw new Error("useWishlist must be used within a WishlistProvider");
  }

  return context;
}