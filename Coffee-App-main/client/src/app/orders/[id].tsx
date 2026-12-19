import React from "react";
import { Image, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useLocalSearchParams } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import Header from "../../../components/Header";
import { COLORS } from "../../../constants";
import { useOrders } from "../../../context/OrderContext";

const formatCurrency = (amount: number) => `R${amount.toFixed(2)}`;

// Small helper to render a dashed "receipt tear" divider
function ReceiptDivider() {
  return (
    <View className="my-4 flex-row items-center">
      <View className="mx-1 h-3 w-3 rounded-full" style={{backgroundColor:COLORS.primary}} />
      <View
        className="flex-1 border-t border-dashed"
        style={{backgroundColor:COLORS.accent}}
      />
      <View className="mx-1 h-3 w-3 rounded-full"style={{backgroundColor:COLORS.primary}} />
    </View>
  );
}

// Status  coffee-shop label
const STATUS_META: Record<string, { icon: keyof typeof Ionicons.glyphMap; label: string }> = {
  pending: { icon: "hourglass-outline", label: "Order received" },
  processing: { icon: "cafe-outline", label: "Being brewed" },
  preparing: { icon: "cafe-outline", label: "Being brewed" },
  shipped: { icon: "bicycle-outline", label: "On its way" },
  delivered: { icon: "checkmark-done-circle-outline", label: "Delivered" },
  cancelled: { icon: "close-circle-outline", label: "Cancelled" },
};

export default function OrderDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { orders } = useOrders();
  const order = orders.find((currentOrder) => currentOrder._id === id);

  if (!order) {
    return (
      <SafeAreaView className="flex-1 bg-orange-100">
        <Header showBack title="Order details" />
        <View className="flex-1 items-center justify-center px-6">
          <Ionicons name="cafe-outline" size={48} color={COLORS.primary} />
          <Text className="mt-4 text-lg font-bold">Order not found</Text>
          <Text className="mt-1 text-center text-gray-500">This order may no longer be available.</Text>
        </View>
      </SafeAreaView>
    );
  }

  const address = order.shippingAddress;
  const statusKey = order.orderStatus?.toLowerCase?.() ?? "pending";
  const statusMeta = STATUS_META[statusKey] ?? { icon: "cafe-outline", label: order.orderStatus };

  return (
    <SafeAreaView className="flex-1 bg-orange-100">
      <Header showBack title="Order details" />
      <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 36, gap: 14 }}>
        {/* Receipt-style ticket card */}
        <View
          className="rounded-2xl bg-white p-5"
          style={{
            shadowColor: "#000",
            shadowOpacity: 0.06,
            shadowRadius: 8,
            shadowOffset: { width: 0, height: 4 },
            elevation: 2,
          }}
        >
          <View className="items-center">
            <View className="h-12 w-12 items-center justify-center rounded-full bg-orange-100">
              <Ionicons name="cafe" size={22} color={COLORS.primary} />
            </View>
            <Text className="mt-2 text-xs uppercase tracking-widest text-gray-400">
              Order ticket
            </Text>
            <Text className="mt-1 text-xl font-bold text-gray-800">{order.orderNumber}</Text>
            <Text className="mt-1 text-sm text-gray-500">
              Placed {new Date(order.createdAt).toLocaleDateString()}
            </Text>
          </View>

          <View className="mt-4 flex-row items-center justify-center">
            <View className="flex-row items-center rounded-full px-3 py-1.5" style={{backgroundColor:COLORS.border}}>
              <Ionicons name={statusMeta.icon} size={14} color={COLORS.primary} />
              <Text
                className="ml-1.5 text-xs font-semibold capitalize"
                style={{ color: COLORS.primary }}
              >
                {statusMeta.label}
              </Text>
            </View>
          </View>

          <ReceiptDivider />

          {/* Items, styled like receipt lines */}
          <Text className="mb-3 text-xs uppercase tracking-widest text-gray-400">Items</Text>
          {order.items.map((item, index) => (
            <View
              key={`${order._id}-${index}`}
              className="mb-4 flex-row items-center last:mb-0 gap-1"
            >
              {typeof item.product !== "string" && item.product.image?.[0] ? (
                <Image
                  source={item.product.image[0]}
                  className="mr-3 h-16 w-16 rounded-xl bg-orange-50 "
                />
              ) : (
                <View className="mr-3 h-16 w-16 items-center justify-center rounded-xl bg-orange-50">
                  <Ionicons name="cafe-outline" size={20} color={COLORS.primary} />
                </View>
              )}
              <View className="flex-1">
                <Text className="font-semibold text-gray-800">{item.name}</Text>
                <Text className="mt-1 text-sm text-gray-500">
                  Qty {item.quantity}
                  {item.size ? `  •  ${item.size}` : ""}
                </Text>
              </View>
              <Text className="font-semibold text-gray-800">
                {formatCurrency(item.price * item.quantity)}
              </Text>
            </View>
          ))}

          <ReceiptDivider />

          {/* Summary, styled like a printed receipt total */}
          <Text className="mb-3 text-xs uppercase tracking-widest text-gray-400">Summary</Text>
          <SummaryRow label="Subtotal" value={formatCurrency(order.subtotal)} />
          <SummaryRow label="Delivery" value={formatCurrency(order.shippingCost)} />
          <SummaryRow label="Tax" value={formatCurrency(order.tax)} />
          <View
            className="mt-3 flex-row items-center justify-between border-t pt-3"
            style={{ borderColor: "#D9CFC5", borderStyle: "dashed" }}
          >
            <Text className="text-base font-bold text-gray-800">Total</Text>
            <Text className="text-lg font-bold" style={{ color: COLORS.primary }}>
              {formatCurrency(order.totalAmount)}
            </Text>
          </View>
        </View>

        {/* Delivery address */}
        <View className="rounded-2xl bg-white p-4">
          <View className="mb-3 flex-row items-center">
            <Ionicons name="location-outline" size={18} color={COLORS.primary} />
            <Text className="ml-2 text-base font-bold text-gray-800">Delivery address</Text>
          </View>
          <Text className="ml-6 leading-5 text-gray-600">
            {address.street}
            {"\n"}
            {address.city}, {address.state} {address.zipCode}
            {"\n"}
            {address.country}
          </Text>
        </View>

        {/* Payment */}
        <View className="rounded-2xl bg-white p-4">
          <View className="mb-3 flex-row items-center">
            <Ionicons name="card-outline" size={18} color={COLORS.primary} />
            <Text className="ml-2 text-base font-bold text-gray-800">Payment</Text>
          </View>
          <View className="ml-6 flex-row items-center justify-between">
            <Text className="capitalize text-gray-600">{order.paymentMethod}</Text>
            <Text className="capitalize font-semibold" style={{ color: COLORS.primary }}>
              {order.paymentStatus}
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <View className="mb-2 flex-row justify-between">
      <Text className="text-gray-600">{label}</Text>
      <Text className="text-gray-800">{value}</Text>
    </View>
  );
}