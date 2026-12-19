import { View, Text, TouchableOpacity, Image } from "react-native";
import React from "react";
import { ProductCardProps } from "../constants/types";
import { Link } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "../constants";
import { useWishlist } from "../context/WishlistContext";


export default function ProductCard({ product }: ProductCardProps) {
  const { toggleWishlist, isInWishlist } = useWishlist();
  const isLiked = isInWishlist(product.id);

  return (
    <Link href={`/product/${product.id}`} asChild>
      <TouchableOpacity
        accessibilityRole="button"
        accessibilityLabel={`${product.name}, R${product.price.toFixed(2)}`}
        className="mb-4 w-[48%] overflow-hidden rounded-2xl border border-orange-100 bg-white"
      >
        <View className="relative h-48">
          <Image
            source={product.image[0]}
            className="w-full h-full"
            resizeMode="cover"
          />

          {/* Favorite Icon */}
          <TouchableOpacity
            accessibilityRole="button"
            accessibilityLabel={isLiked ? "Remove from favorites" : "Add to favorites"}
            className="absolute right-2 top-2 h-10 w-10 items-center justify-center rounded-full bg-white"
            hitSlop={8}
            onPress={(e) => {
              e.stopPropagation();
              toggleWishlist(product);
            }}
          >
            <Ionicons
              name={isLiked ? "heart" : "heart-outline"}
              size={20}
              color={isLiked ? COLORS.error : COLORS.primary}
            />
          </TouchableOpacity>

          {/* Product Tag */}
          {product.tag && (
            <View
              className="absolute left-2 top-2 rounded-full px-2.5 py-1.5"
              style={{ backgroundColor: COLORS.primary }}
            >
              <Text className="text-white text-xs font-semibold">
                {product.tag}
              </Text>
            </View>
          )}
        </View>

        <View className="p-3">
          <View className="mb-1 flex-row items-center gap-1">
            <Ionicons name="star" size={14} color="#C17935" />
            <Text className="text-xs font-bold text-stone-500">
              {product.ratings.average.toFixed(1)}
            </Text>
          </View>

          <Text
            className="mb-2 text-sm font-bold text-orange-950"
            numberOfLines={1}
          >
            {product.name}
          </Text>

          <View className="flex-row items-center justify-between">
            <Text className="text-base font-extrabold text-orange-900">
              R{product.price.toFixed(2)}
            </Text>
            <View className="h-7 w-7 items-center justify-center rounded-full bg-orange-950">
              <Ionicons name="arrow-forward" size={14} color="white" />
            </View>
          </View>
        </View>
      </TouchableOpacity>
    </Link>
  );
}
