import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import { Image, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Header from "../../../components/Header";
import { COLORS } from "../../../constants";
import { useCart } from "../../../context/CartContext";

export default function Cart() {
  const { cartItems, cartTotal, itemCount, removeFromCart, changeQuantity } = useCart();
  const router = useRouter();
  const shipping = 35;
  const total = cartTotal + shipping;

  return (
    <SafeAreaView className="flex-1 bg-orange-50" edges={["top"]}>
      <Header title="Your Cart" />

      {cartItems.length === 0 ? (
        <View className="flex-1 items-center justify-center px-8">
          <View className="h-20 w-20 items-center justify-center rounded-full bg-orange-100">
            <Ionicons name="bag-outline" size={38} color={COLORS.primary} />
          </View>
          <Text className="mt-5 text-2xl font-extrabold text-orange-950">Your cart is empty</Text>
          <Text className="mt-2 text-center leading-5 text-stone-500">
            Add a favorite coffee or pastry to get your order started.
          </Text>
          <TouchableOpacity
            accessibilityRole="button"
            onPress={() => router.push("/product/shop")}
            className="mt-6 rounded-2xl bg-orange-950 px-6 py-4"
          >
            <Text className="font-bold text-white">Browse Menu</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <>
          <ScrollView
            className="flex-1"
            contentContainerStyle={{ padding: 16, paddingBottom: 20 }}
            showsVerticalScrollIndicator={false}
          >
            <View className="mb-4">
              <Text className="text-xl font-extrabold text-orange-950">
                {itemCount} {itemCount === 1 ? "item" : "items"}
              </Text>
              <Text className="mt-0.5 text-sm text-stone-500">Review your order before checkout.</Text>
            </View>

            {cartItems.map((item) => (
              <View
                key={item.id}
                className="mb-3 flex-row rounded-2xl border border-orange-100 bg-white p-3"
              >
                <Image
                  source={item.product.image[0]}
                  resizeMode="cover"
                  className="h-28 w-24 rounded-xl bg-orange-100"
                />
                <View className="ml-3 flex-1 py-1">
                  <View className="flex-row items-start justify-between">
                    <View className="mr-2 flex-1">
                      <Text className="text-base font-extrabold text-orange-950" numberOfLines={1}>
                        {item.product.name}
                      </Text>
                      <Text className="mt-1 text-xs text-stone-500">Size {item.size}</Text>
                    </View>
                    <TouchableOpacity
                      accessibilityRole="button"
                      accessibilityLabel={`Remove ${item.product.name}`}
                      onPress={() => removeFromCart(item.productId, item.size)}
                      hitSlop={8}
                      className="h-8 w-8 items-center justify-center"
                    >
                      <Ionicons name="trash-outline" size={18} color={COLORS.secondary} />
                    </TouchableOpacity>
                  </View>

                  <View className="mt-auto flex-row items-end justify-between">
                    <Text className="text-base font-extrabold text-orange-950">
                      R{(item.price * item.quantity).toFixed(2)}
                    </Text>
                    <View className="flex-row items-center rounded-xl bg-orange-50">
                      <TouchableOpacity
                        accessibilityRole="button"
                        accessibilityLabel={`Decrease ${item.product.name} quantity`}
                        onPress={() => changeQuantity(item.productId, -1, item.size)}
                        className="h-10 w-10 items-center justify-center"
                      >
                        <Ionicons name="remove" size={17} color={COLORS.primary} />
                      </TouchableOpacity>
                      <Text className="w-7 text-center text-sm font-extrabold text-orange-950">
                        {item.quantity}
                      </Text>
                      <TouchableOpacity
                        accessibilityRole="button"
                        accessibilityLabel={`Increase ${item.product.name} quantity`}
                        onPress={() => changeQuantity(item.productId, 1, item.size)}
                        className="h-10 w-10 items-center justify-center"
                      >
                        <Ionicons name="add" size={17} color={COLORS.primary} />
                      </TouchableOpacity>
                    </View>
                  </View>
                </View>
              </View>
            ))}
          </ScrollView>

          <View className="rounded-t-3xl border-t border-orange-100 bg-white p-5">
            <SummaryRow label="Subtotal" value={`R${cartTotal.toFixed(2)}`} />
            <SummaryRow label="Delivery" value={`R${shipping.toFixed(2)}`} />
            <View className="my-3 h-px bg-orange-100" />
            <View className="mb-4 flex-row items-center justify-between">
              <Text className="text-lg font-extrabold text-orange-950">Total</Text>
              <Text className="text-2xl font-extrabold text-orange-950">R{total.toFixed(2)}</Text>
            </View>
            <TouchableOpacity
              accessibilityRole="button"
              onPress={() => router.push("/product/checkout")}
              className="h-14 flex-row items-center justify-center gap-2 rounded-2xl bg-orange-950"
            >
              <Text className="text-base font-bold text-white">Continue to Checkout</Text>
              <Ionicons name="arrow-forward" size={19} color="white" />
            </TouchableOpacity>
          </View>
        </>
      )}
    </SafeAreaView>
  );
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <View className="mb-2 flex-row justify-between">
      <Text className="text-sm text-stone-500">{label}</Text>
      <Text className="text-sm font-bold text-orange-950">{value}</Text>
    </View>
  );
}
