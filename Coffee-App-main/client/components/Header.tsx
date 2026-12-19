import { View, Text, TouchableOpacity, Image } from "react-native";
import React, { useEffect, useRef } from "react";
import { Animated } from "react-native";
import { HeaderProps } from "../constants/types";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { COLORS } from "../constants";
import { useCart } from "../context/CartContext";

export default function Header({ title, showBack, showSearch, showCart, showMenu, showLogo }: HeaderProps) {
  const router = useRouter();
  const { itemCount } = useCart();
  const badgeScale = useRef(new Animated.Value(1)).current;
  const previousItemCount = useRef(itemCount);

  useEffect(() => {
    if (itemCount === previousItemCount.current) return;

    previousItemCount.current = itemCount;
    badgeScale.setValue(0.65);
    Animated.spring(badgeScale, {
      toValue: 1,
      friction: 4,
      tension: 130,
      useNativeDriver: true,
    }).start();
  }, [badgeScale, itemCount]);

  return (
    <View className="flex-row items-center justify-between px-4 py-3 bg-white">
      {/*left side of the page */}
      <View className="flex-row items-center flex-1">
        {showBack && (
          <TouchableOpacity
            accessibilityRole="button"
            accessibilityLabel="Go back"
            onPress={() => router.back()}
            className="mr-3 h-11 w-11 items-center justify-center rounded-full bg-orange-50"
          >
            <Ionicons name="arrow-back" size={22} color={COLORS.primary} />
          </TouchableOpacity>
        )}

        {showMenu && (
          <TouchableOpacity
            accessibilityRole="button"
            accessibilityLabel="Open profile"
            onPress={() => router.push("/(tabs)/profile")}
            className="mr-3 h-11 w-11 items-center justify-center"
          >
            <Ionicons name="menu-outline" size={30} color={COLORS.primary} />
          </TouchableOpacity>
        )}

        {showLogo ? (
          <View className="flex-row items-center justify-between px-4 py-3 bg-white relative">
            <Image
              source={require("../assets/coffee-Logo.png")}
              style={{ width: "100%", height: 60 }}
              resizeMode="contain"
            />
          </View>
        ) : (
          title && (
            <Text className="text-xl font-bold text-black text-center flex-1 mr-8">
              {title}
            </Text>
          )
        )}
        {!title && !showSearch ? <View className="flex-1" /> : null}
      </View>

      {/*right side of the page */}
      <View className="flex-row items-center gap-4">
        {showSearch && (
          <TouchableOpacity
            accessibilityRole="button"
            accessibilityLabel="Search menu"
            onPress={() => router.push("/product/shop")}
            className="h-11 w-11 items-center justify-center"
          >
            <Ionicons name="search-outline" size={24} color={COLORS.primary} />
          </TouchableOpacity>
        )}

        {showCart && (
          <TouchableOpacity
            accessibilityRole="button"
            accessibilityLabel={`Cart with ${itemCount} items`}
            onPress={() => router.push("/(tabs)/cart")}
            className="h-11 w-11 items-center justify-center"
          >
            <View className="relative">
              <Ionicons name="bag-outline" size={28} color={COLORS.primary} />
              {itemCount > 0 && (
                <Animated.View
                  style={{ transform: [{ scale: badgeScale }] }}
                  className="absolute -right-2 -top-2 min-w-5 items-center justify-center rounded-full bg-orange-900 px-1 py-0.5"
                >
                  <Text className="text-[10px] font-bold text-white">
                    {itemCount > 9 ? "9+" : itemCount}
                  </Text>
                </Animated.View>
              )}
            </View>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}
