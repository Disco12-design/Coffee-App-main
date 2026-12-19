import { Stack } from "expo-router";
import "../../global.css";
import { WishlistProvider } from "../../context/WishlistContext";
import Toast from "react-native-toast-message";
import { CartProvider } from "../../context/CartContext";
import { OrderProvider } from "../../context/OrderContext";

export default function RootLayout() {
  return (
    <WishlistProvider>
      <CartProvider>
        <OrderProvider>
          <>
            <Stack
              screenOptions={{
                headerShown: false,
              }}
            />
            <Toast />
          </>
        </OrderProvider>
      </CartProvider>
    </WishlistProvider>
  );
}
