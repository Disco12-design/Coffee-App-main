
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useRef, useState } from "react";
import {
  Animated,
  Dimensions,
  Easing,
  Image,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { POPULAR } from "@/assets/assets";
import { COLORS } from "../../../constants";
import { Product } from "../../../constants/types";
import { useCart } from "../../../context/CartContext";
import { useWishlist } from "../../../context/WishlistContext";

export default function ProductDetails() {
  const { width, height } = Dimensions.get("window");
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();

  const product: Product | undefined = POPULAR.find((item) => item.id === id);

  const [selectedSizes, setSelectedSizes] = useState<Record<string, string>>({});
  const { addToCart, itemCount } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  const [showQuickDrop, setShowQuickDrop] = useState(false);
  const [lastAddedCount, setLastAddedCount] = useState(0);

  // Animation values
  const quickDropX = useRef(new Animated.Value(0)).current;
  const quickDropY = useRef(new Animated.Value(0)).current;
  const quickDropOpacity = useRef(new Animated.Value(0)).current;
  const quickDropScale = useRef(new Animated.Value(1)).current;
  const quickDropRotate = useRef(new Animated.Value(0)).current;

  const addButtonScale = useRef(new Animated.Value(1)).current;
  const cartScale = useRef(new Animated.Value(1)).current;

  if (!product) {
    return (
      <SafeAreaView className="flex-1 items-center justify-center bg-orange-50 px-6">
        <Ionicons name="cafe-outline" size={46} color={COLORS.primary} />

        <Text className="mt-4 text-xl font-bold text-orange-950">
          Product not found
        </Text>

        <TouchableOpacity
          className="mt-5 rounded-2xl bg-orange-950 px-5 py-3"
          onPress={() => router.back()}
        >
          <Text className="font-bold text-white">Back to menu</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  const isLiked = isInWishlist(product.id);
  const sizes = product.sizes ?? ["M"];
  const selectedSize = selectedSizes[product.id] ?? sizes[0];

  // Add to cart animation
  const handleAddToCart = async () => {
    await addToCart(product, selectedSize);

    setLastAddedCount(1);
    setShowQuickDrop(true);

    // Start from the centre of the screen
    quickDropX.setValue(width / 2 - 24);
    quickDropY.setValue(height / 2 - 24);

    quickDropOpacity.setValue(0);
    quickDropScale.setValue(1);
    quickDropRotate.setValue(0);

    addButtonScale.setValue(1);
    cartScale.setValue(1);

    // Button press animation
    Animated.sequence([
      Animated.spring(addButtonScale, {
        toValue: 0.94,
        speed: 30,
        bounciness: 8,
        useNativeDriver: true,
      }),

      Animated.spring(addButtonScale, {
        toValue: 1,
        friction: 4,
        tension: 180,
        useNativeDriver: true,
      }),
    ]).start();

    // Fly from centre to top-right cart
    Animated.parallel([
      // Horizontal movement
      Animated.timing(quickDropX, {
        toValue: width - 62,
        duration: 1600,
        easing: Easing.inOut(Easing.cubic),
        useNativeDriver: true,
      }),

      // Vertical movement
      Animated.timing(quickDropY, {
        toValue: 2,
        duration: 1600,
        easing: Easing.inOut(Easing.cubic),
        useNativeDriver: true,
      }),

      // Gradually shrink
      Animated.timing(quickDropScale, {
        toValue: 0.3,
        duration: 1600,
        easing: Easing.in(Easing.cubic),
        useNativeDriver: true,
      }),

      // Rotation
      Animated.timing(quickDropRotate, {
        toValue: 1,
        duration: 1600,
        easing: Easing.inOut(Easing.cubic),
        useNativeDriver: true,
      }),

      // Fade animation
      Animated.sequence([
        Animated.timing(quickDropOpacity, {
          toValue: 1,
          duration: 200,
          useNativeDriver: true,
        }),

        Animated.delay(1100),

        Animated.timing(quickDropOpacity, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
        }),
      ]),
    ]).start(({ finished }) => {
      if (!finished) return;

      setShowQuickDrop(false);

      // Cart impact bounce
      Animated.sequence([
        Animated.spring(cartScale, {
          toValue: 0.8,
          speed: 25,
          bounciness: 12,
          useNativeDriver: true,
        }),

        Animated.spring(cartScale, {
          toValue: 1.2,
          speed: 20,
          bounciness: 14,
          useNativeDriver: true,
        }),

        Animated.spring(cartScale, {
          toValue: 1,
          friction: 4,
          tension: 160,
          useNativeDriver: true,
        }),
      ]).start();
    });
  };

  return (
    <SafeAreaView className="flex-1 bg-orange-50" edges={["top"]}>

      {/* Flying Coffee Animation */}
      {showQuickDrop && (
        <Animated.View
          pointerEvents="none"
          accessibilityLiveRegion="polite"
          style={{
            opacity: quickDropOpacity,

            transform: [
              { translateX: quickDropX },
              { translateY: quickDropY },
              { scale: quickDropScale },

           
            ],
          }}
          className="absolute left-0 top-0 z-30 h-12 w-12 items-center justify-center rounded-full border-2 border-orange-200 bg-white shadow-xl"
        >
          <Ionicons name="cafe" size={24} color={COLORS.primary} />

          <View className="absolute -right-1 -top-1 h-5 min-w-5 items-center justify-center rounded-full bg-orange-950 px-1">
            <Text className="text-[10px] font-extrabold text-white">
              +{lastAddedCount}
            </Text>
          </View>
        </Animated.View>
      )}

      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingBottom: 110 }}
        showsVerticalScrollIndicator={false}
      >
        <View className="relative h-[420px] overflow-hidden rounded-b-[32px] bg-orange-100">
          <ScrollView horizontal pagingEnabled showsHorizontalScrollIndicator={false}>
            {product.image.map((image, index) => (
              <Image
                key={index}
                source={image}
                style={{ width, height: 420 }}
                resizeMode="cover"
              />
            ))}
          </ScrollView>

          <View className="absolute left-4 right-4 top-3 flex-row items-start justify-between">
            <TouchableOpacity
              accessibilityRole="button"
              accessibilityLabel="Go back"
              className="h-11 w-11 items-center justify-center rounded-full bg-white"
              onPress={() => router.back()}
            >
              <Ionicons name="arrow-back" size={22} color={COLORS.primary} />
            </TouchableOpacity>

            <View className="flex-row gap-2">
              <TouchableOpacity
                accessibilityRole="button"
                accessibilityLabel={isLiked ? "Remove from favorites" : "Add to favorites"}
                className="h-11 w-11 items-center justify-center rounded-full bg-white"
                onPress={() => toggleWishlist(product)}
              >
                <Ionicons
                  name={isLiked ? "heart" : "heart-outline"}
                  size={22}
                  color={isLiked ? COLORS.error : COLORS.primary}
                />
              </TouchableOpacity>

              <Animated.View style={{ transform: [{ scale: cartScale }] }}>
                <TouchableOpacity
                  accessibilityRole="button"
                  accessibilityLabel={`Open cart with ${itemCount} items`}
                  className="relative h-11 w-11 items-center justify-center rounded-full bg-white"
                  onPress={() => router.push("/(tabs)/cart")}
                >
                  <Ionicons name="bag-outline" size={23} color={COLORS.primary} />

                  {itemCount > 0 && (
                    <View className="absolute -right-1 -top-1 h-5 min-w-5 items-center justify-center rounded-full bg-orange-950 px-1">
                      <Text className="text-[10px] font-extrabold text-white">
                        {itemCount > 9 ? "9+" : itemCount}
                      </Text>
                    </View>
                  )}
                </TouchableOpacity>
              </Animated.View>
            </View>
          </View>
        </View>

        <View className="px-5 pt-6">
          <View className="flex-row items-start justify-between">
            <View className="mr-4 flex-1">
              <Text className="text-3xl font-extrabold text-orange-950">
                {product.name}
              </Text>

              <View className="mt-2 flex-row items-center gap-1.5">
                <Ionicons name="star" size={15} color="#C17935" />

                <Text className="font-bold text-orange-950">
                  {product.ratings.average.toFixed(1)}
                </Text>

                {product.ratings.count ? (
                  <Text className="text-xs text-stone-500">
                    ({product.ratings.count} reviews)
                  </Text>
                ) : null}
              </View>
            </View>

            <Text className="pt-1 text-2xl font-extrabold text-orange-900">
              R{product.price.toFixed(2)}
            </Text>
          </View>

          <Text className="mt-7 text-base font-bold text-orange-950">
            About this order
          </Text>

          <Text className="mt-2 text-[15px] leading-6 text-stone-600">
            {product.description}
          </Text>

          <View className="my-6 h-px bg-orange-100" />

          <Text className="text-base font-bold text-orange-950">
            Choose your size
          </Text>

          <View className="mt-3 flex-row gap-3">
            {sizes.map((size) => {
              const selected = selectedSize === size;

              return (
                <TouchableOpacity
                  key={size}
                  accessibilityRole="button"
                  accessibilityState={{ selected }}
                  onPress={() =>
                    setSelectedSizes((current) => ({
                      ...current,
                      [product.id]: size,
                    }))
                  }
                  className={`h-12 w-16 items-center justify-center rounded-2xl border ${
                    selected
                      ? "border-orange-950 bg-orange-950"
                      : "border-orange-200 bg-white"
                  }`}
                >
                  <Text
                    className={`font-bold ${
                      selected ? "text-white" : "text-orange-950"
                    }`}
                  >
                    {size}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          <View className="mt-6 flex-row items-center gap-2 rounded-2xl bg-green-50 p-4">
            <Ionicons name="leaf-outline" size={18} color="#3F7A57" />

            <Text className="text-sm font-medium text-green-800">
              Freshly prepared to order
            </Text>
          </View>
        </View>
      </ScrollView>

      {/* Bottom Add to Cart Section */}
      <View className="absolute bottom-0 left-0 right-0 flex-row items-center justify-between border-t border-orange-100 bg-white px-5 pb-6 pt-4">
        <View>
          <Text className="text-xs font-medium text-stone-500">
            Total
          </Text>

          <Text className="text-2xl font-extrabold text-orange-950">
            R{product.price.toFixed(2)}
          </Text>
        </View>

        <Animated.View style={{ transform: [{ scale: addButtonScale }] }}>
          <TouchableOpacity
            accessibilityRole="button"
            accessibilityLabel={`Add ${product.name} to cart`}
            onPress={handleAddToCart}
            className="h-14 min-w-44 flex-row items-center justify-center gap-2 rounded-2xl bg-orange-950 px-6"
          >
            <Ionicons name="bag-add-outline" size={20} color="white" />

            <Text className="text-base font-bold text-white">
              Add to Cart
            </Text>
          </TouchableOpacity>
        </Animated.View>
      </View>
    </SafeAreaView>
  );
}
