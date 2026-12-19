import { View, Text, ScrollView,TouchableOpacity } from "react-native";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import Header from "../../../components/Header";
import { useWishlist } from "../../../context/WishlistContext";
import { useRouter } from "expo-router";
import ProductCard from "../../../components/ProductCard";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "../../../constants";

export default function Favorite() {
  const { wishlist } = useWishlist();
  const router = useRouter();
  return (
    <SafeAreaView className="flex-1 bg-orange-100" edges={["top"]}>
      <Header title="Favorite" showCart />

      {wishlist.length > 0 ? (
        <ScrollView
          className="flex-1 px-4 mt-4"
          showsVerticalScrollIndicator={false}
        >
          <View className="flex-row flex-wrap justify-between">
          
            {wishlist.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </View>
        </ScrollView>
      ) : (
        <View className="flex-1 items-center justify-center " >
          <Ionicons name="heart-outline" size={42} color={COLORS.primary} />
          <Text className="mt-4 text-xl font-bold text-orange-950">
            Save something for later
          </Text>
          <Text className="mt-2 px-8 text-center text-stone-500">
            Tap the heart on a product and it will appear here.
          </Text>
          <TouchableOpacity
            accessibilityRole="button"
            className="mt-5 flex-row rounded-full"
            onPress={() => router.push("/product/shop")}
          >
      
            <View className="flex-row gap-4 py-2 px-5 justify-center items-center rounded-lg" style={{backgroundColor : COLORS.primary}}>
              <Ionicons
                name="basket-outline"
                size={24}
                color={COLORS.accent}
              />
              <Text className="font-bold text-white">Browse Menu</Text>
            </View>
          </TouchableOpacity>
        </View>
      )}
    </SafeAreaView>
  );
}
