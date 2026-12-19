import {View,Text,ActivityIndicator,ScrollView,TouchableOpacity,} from"react-native";
import React, { useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { useCart } from "../../../context/CartContext";
import { useOrders } from "../../../context/OrderContext";
import { useRouter } from "expo-router";
import { Address } from "../../../constants/types";
import { dummyAddress } from "@/assets/assets";
import Toast from "react-native-toast-message";
import { COLORS } from "../../../constants";
import Header from "../../../components/Header";
import { Ionicons } from "@expo/vector-icons";

export default function Checkout() {
  const { cartTotal, cartItems, clearCart } = useCart();
  const { placeOrder } = useOrders();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const selectedAddress =
    (dummyAddress.find((address: any) => address.isDefault) ??
      dummyAddress[0] ??
      null) as Address | null;
  const shipping = 35.0;
  const total = cartTotal + shipping;

  const handlePlaceOrder = async () => {
    if (!selectedAddress) {
      Toast.show({
        type: "error",
        text1: "error",
        text2: "Please add shipping address ",
      });

      return;
    }

    if (cartItems.length === 0) {
      Toast.show({ type: "error", text1: "Your cart is empty" });
      return;
    }

    setLoading(true);
    placeOrder(cartItems, selectedAddress, shipping);
    await clearCart();
    setLoading(false);
    router.replace("/orders/order");
  };

  return (
    <SafeAreaView className="flex-1  bg-orange-100" edges={["top"]}>
      <Header title="checkout" showBack />
      <ScrollView className="flex-1 px-5  mt-6">
        {/*Address section*/}
        <Text className="font-bold text-xl " style={{ color: COLORS.primary }}>
          Shipping Address
        </Text>
        {selectedAddress ? (
          <View className="bg-white mt-5 rounded-xl border-2 ">
            <View className="flex-row justify-between mb-3 items-center ml-4">
              <Text className="font-bold ml-2  text-slate-900">
                {selectedAddress.type}
              </Text>
              <TouchableOpacity onPress={() => router.push("/address/address")}>
                <Text className="text-accent mr-2">Change Address</Text>
              </TouchableOpacity>
            </View>
            <View className="ml-4 py-2">
              <Text className="font-light leading-5 gap-4">
                {selectedAddress.street}, {selectedAddress.city}
                {"\n"}
                {selectedAddress.province}, {selectedAddress.zipCode}
                {"\n"}
                {selectedAddress.country}
              </Text>
            </View>
          </View>
        ) : (
          <TouchableOpacity
            onPress={() => router.push("/address/address")}
            className="bg-white items-center mt-6 py-4 px-6 rounded-full border-2 border-gray-900"
          >
            <Text className="font-bold text-xl">Add Address</Text>
          </TouchableOpacity>
        )}

        {/*payment on delivery */}
        <Text
          className="font-bold text-xl mt-5 "
          style={{ color: COLORS.primary }}
        >
          Payment
        </Text>

        <TouchableOpacity
          accessibilityRole="button"
          accessibilityState={{ selected: true }}
          className="mb-4 flex-row items-center gap-3 rounded-xl border-2 border-primary bg-white p-4 shadow-sm"
        >
          <Ionicons name="cash-outline" size={20} color={(COLORS.accent)} />
          <View className="flex-1 mt-3">
            <Text className="text-base font-bold ">Cash on delivery</Text>
            <Text className="text-xs font-light">
              Pay when you receive order
            </Text>
          </View>
          <Ionicons name="checkmark-circle" size={25} color={COLORS.accent} />
        </TouchableOpacity>

        <View className="mb-4 flex-row items-center justify-center gap-2 px-4">
          <Ionicons name="lock-closed-outline" size={15} color={COLORS.secondary} />
          <Text className="text-xs text-stone-500">Card payments will be available soon</Text>
        </View>

        {/*order summary*/}
        <View className="flex-1 bg-secondary/40 p-2 border-2 rounded-xl">
          <Text className="font-bold text-xl mt-5 underline">
            Order Summary
          </Text>

          {/*subtotal */}

          <View className=" p-2 rounded-xl flex-row justify-between">
            <Text className="font-light">Subtotal</Text>
            <Text className="font-semibold">R{cartTotal.toFixed(2)}</Text>
          </View>
          {/*shipping details */}

          <View className=" p-2 rounded-xl flex-row justify-between">
            <Text className="font-light">Shipping</Text>
            <Text className="font-semibold ">R{shipping.toFixed(2)}</Text>
          </View>
          {/*total of order*/}
          <View className=" p-2 rounded-xl flex-row justify-between">
            <Text className="font-extrabold text-xl">Total</Text>
            <Text className="font-extrabold text-xl" style={{color:COLORS.accent}}>R{total.toFixed(2)}</Text>
          </View>

          <TouchableOpacity
            accessibilityRole="button"
            accessibilityLabel="Place order"
            className={`mt-4 items-center rounded-2xl py-1 ${
              loading ? "bg-gray-400" : "bg-primary"
            }`}
            onPress={handlePlaceOrder}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color={COLORS.accent} />
            ) : (
              <View className="w-full items-center">
                <Text
                  className="w-full rounded-2xl py-4 text-center text-base font-bold"
                  style={{
                    backgroundColor: COLORS.secondary,
                    color: COLORS.surface,
                  }}
                >
                  Place Order
                </Text>
              </View>
            )}
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
