import { FlatList, Image, Pressable, Text, View } from "react-native";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import Header from "../../../components/Header";
import { useOrders } from "../../../context/OrderContext";
import { COLORS } from "../../../constants";
import { useRouter } from "expo-router";

// Status → icon + friendly coffee-shop label (kept in sync with the order details screen)
const STATUS_META: Record<string, { icon: keyof typeof Ionicons.glyphMap; label: string }> = {
  pending: { icon: "hourglass-outline", label: "Order received" },
  processing: { icon: "cafe-outline", label: "Being brewed" },
  preparing: { icon: "cafe-outline", label: "Being brewed" },
  shipped: { icon: "bicycle-outline", label: "On its way" },
  delivered: { icon: "checkmark-done-circle-outline", label: "Delivered" },
  cancelled: { icon: "close-circle-outline", label: "Cancelled" },
};

function ReceiptDivider() {
  return (
    <View className="my-3 flex-row items-center">
      <View className="mx-0.5 h-2 w-2 rounded-full bg-orange-100" />
      <View className="flex-1 border-t border-dashed" style={{ borderColor: "#D9CFC5" }} />
      <View className="mx-0.5 h-2 w-2 rounded-full bg-orange-100" />
    </View>
  );
}

export default function OrderScreen() {
  const { orders } = useOrders();
  const router = useRouter();

  return (
    <SafeAreaView className="flex-1 bg-orange-100">
      <Header showBack title="My orders" />
      <FlatList
        data={orders}
        keyExtractor={(item) => item._id}
        contentContainerStyle={{ padding: 20, gap: 14, flexGrow: 1 }}
        ListEmptyComponent={
          <View className="flex-1 items-center justify-center">
            <View className="mb-3 h-14 w-14 items-center justify-center rounded-full bg-white">
              <Ionicons name="cafe-outline" size={26} color={COLORS.primary} />
            </View>
            <Text className="text-lg font-semibold text-gray-800">No orders yet</Text>
            <Text className="mt-1 text-gray-500">Your placed orders will appear here.</Text>
          </View>
        }
        renderItem={({ item }) => {
          const statusKey = item.orderStatus?.toLowerCase?.() ?? "pending";
          const statusMeta = STATUS_META[statusKey] ?? {
            icon: "cafe-outline" as const,
            label: item.orderStatus,
          };

          return (
            <Pressable
              onPress={() => router.push(`/orders/${item._id}` as never)}
              className="rounded-2xl bg-white p-4"
              style={{
                shadowColor: "#000",
                shadowOpacity: 0.05,
                shadowRadius: 6,
                shadowOffset: { width: 0, height: 3 },
                elevation: 1,
              }}
            >
              <View className="flex-row items-center justify-between">
                <View className="flex-row items-center">
                  <View className="mr-3 h-9 w-9 items-center justify-center rounded-full bg-orange-100">
                    <Ionicons name="cafe" size={16} color={COLORS.primary} />
                  </View>
                  <View>
                    <Text className="text-base font-bold text-gray-800">{item.orderNumber}</Text>
                    <Text className="mt-0.5 text-xs text-gray-500">
                      {new Date(item.createdAt).toLocaleDateString()}
                    </Text>
                  </View>
                </View>
                <View className="flex-row items-center rounded-full bg-orange-100 px-3 py-1">
                  <Ionicons name={statusMeta.icon} size={12} color={COLORS.primary} />
                  <Text
                    className="ml-1 text-xs font-semibold capitalize"
                    style={{ color: COLORS.primary }}
                  >
                    {statusMeta.label}
                  </Text>
                </View>
              </View>

              <ReceiptDivider />

              {item.items.map((orderItem, index) => (
                <View key={`${item._id}-${index}`} className="mb-3 flex-row items-center last:mb-0">
                  {typeof orderItem.product !== "string" && orderItem.product.image?.[0] ? (
                    <Image
                      source={orderItem.product.image[0]}
                      className="mr-3 h-14 w-14 rounded-xl bg-orange-50"
                      resizeMode="cover"
                    />
                  ) : (
                    <View className="mr-3 h-14 w-14 items-center justify-center rounded-xl bg-orange-50">
                      <Ionicons name="cafe-outline" size={18} color={COLORS.primary} />
                    </View>
                  )}
                  <Text className="flex-1 text-gray-700" numberOfLines={1}>
                    {orderItem.quantity} x {orderItem.name}
                    {orderItem.size ? ` (${orderItem.size})` : ""}
                  </Text>
                  <Text className="font-medium text-gray-800">
                    R{(orderItem.price * orderItem.quantity).toFixed(2)}
                  </Text>
                </View>
              ))}

              <View
                className="mt-1 flex-row justify-between border-t pt-3"
                style={{ borderColor: "#D9CFC5", borderStyle: "dashed" }}
              >
                <Text className="font-bold text-gray-800">Total</Text>
                <Text className="font-bold" style={{ color: COLORS.primary }}>
                  R{item.totalAmount.toFixed(2)}
                </Text>
              </View>
            </Pressable>
          );
        }}
      />
    </SafeAreaView>
  );
}