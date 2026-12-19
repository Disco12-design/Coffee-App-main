import {View,Text,TextInput,TouchableOpacity,Image,ActivityIndicator,FlatList,} from "react-native";
import React, { useState } from "react";
import Header from "../../../components/Header";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "../../../constants";
import { CATEGORY, POPULAR } from "@/assets/assets";
import ProductCard from "../../../components/ProductCard";

export default function Shop() {
  const [loading, setLoading] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(1);
  const [searchProduct, setSearchProduct] = useState("");

  // Number of products currently visible
  const [visibleProducts, setVisibleProducts] = useState(6);

  // Filter products
  const filteredProducts = POPULAR.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchProduct.toLowerCase());

    const matchesCategory =
      selectedCategory === 1 || product.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  // Products to display
  const displayedProducts = filteredProducts.slice(0, visibleProducts);

  // Load more products
  const loadMoreProducts = () => {
    if (visibleProducts < filteredProducts.length) {
      setLoading(true);

      // Simulate loading delay
      setTimeout(() => {
        setVisibleProducts((prev) => prev + 4);
        setLoading(false);
      }, 700);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-orange-100">
      <Header title="Menu" showBack showCart />

      {/* Search */}
      <View className="items-center">
        <View className="flex-row items-center bg-slate-50 mt-4 py-2 px-2 rounded-full w-[95%] gap-2">
          <Ionicons
            name="search"
            size={20}
            color={COLORS.primary}
          />

          <TextInput
            accessibilityLabel="Search menu"
            placeholder="Search coffee, pastries, or merch…"
            placeholderTextColor={COLORS.secondary}
            className="min-h-11 flex-1 text-base font-medium"
            value={searchProduct}
            onChangeText={(value) => {
              setSearchProduct(value);
              setVisibleProducts(6);
            }}
          />
        </View>

        {/* Categories */}
        <FlatList
          horizontal
          data={CATEGORY}
          keyExtractor={(item) => item.id.toString()}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 10 }}
          renderItem={({ item: cat }) => (
            <TouchableOpacity
              accessibilityRole="button"
              accessibilityState={{ selected: selectedCategory === cat.id }}
              onPress={() => {
                setSelectedCategory(cat.id);
                setVisibleProducts(6);
              }}
              className="mr-4 items-center mt-3"
            >
              <View
                className="w-20 h-20 rounded-xl justify-center items-center"
                style={{
                  backgroundColor:
                    selectedCategory === cat.id
                      ? COLORS.accent
                      : COLORS.surface,
                }}
              >
                <Image
                  source={cat.image}
                  style={{ width: 40, height: 40 }}
                  resizeMode="contain"
                />
              </View>

              <Text
                className="mt-2 font-medium"
                style={{
                  color:
                    selectedCategory === cat.id
                      ? COLORS.secondary
                      : "#555",
                }}
              >
                {cat.name}
              </Text>

              <View
                className="mt-1 h-[2px] rounded-full"
                style={{
                  width: selectedCategory === cat.id ? 64 : 0,
                  backgroundColor: COLORS.background,
                }}
              />
            </TouchableOpacity>
          )}
        />
      </View>

      {/* Products */}
      <FlatList
        data={displayedProducts}
        keyExtractor={(item) => item.id.toString()}
        numColumns={2}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingHorizontal: 8,
          paddingTop: 20,
          paddingBottom: 40,
        }}
        columnWrapperStyle={{
          justifyContent: "space-between",
        }}
        renderItem={({ item }) => (
          <ProductCard product={item} />
        )}
        onEndReached={loadMoreProducts}
        onEndReachedThreshold={0.3}
        ListEmptyComponent={
          <View className="items-center py-12">
            <Ionicons name="search-outline" size={36} color={COLORS.primary} />
            <Text className="mt-3 text-lg font-bold text-orange-950">No products found</Text>
            <Text className="mt-1 text-center text-stone-500">
              Try another search or choose a different category.
            </Text>
            <TouchableOpacity
              className="mt-4 rounded-xl bg-orange-950 px-4 py-3"
              onPress={() => {
                setSearchProduct("");
                setSelectedCategory(1);
              }}
            >
              <Text className="font-bold text-white">Clear Filters</Text>
            </TouchableOpacity>
          </View>
        }
        ListFooterComponent={
          loading ? (
            <ActivityIndicator
              size="large"
              color={COLORS.primary}
              style={{ marginVertical: 20 }}
            />
          ) : null
        }
      />
    </SafeAreaView>
  );
}
