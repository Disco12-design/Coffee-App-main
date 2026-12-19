import {View,ScrollView,Image,Dimensions,Text,TouchableOpacity,ActivityIndicator} from "react-native";
import React, { useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import Header from "../../../components/Header";
import { BANNER, CATEGORY, POPULAR } from "@/assets/assets";
import { COLORS } from "../../../constants";
import ProductCard from "../../../components/ProductCard";
import { useRouter } from "expo-router";

const { width } = Dimensions.get("window");

export default function Home() {
  const [activeBannerIndex, setActiveBannerIndex] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState(2);
  const [loading] = useState(false);
  const router = useRouter();
  const products = POPULAR.filter(
    (product) => selectedCategory === 1 || product.category === selectedCategory
  ).slice(0, 4);
  return (
    <SafeAreaView className="flex-1 bg-orange-100" edges={["top"]}>
      <Header showMenu showCart showLogo />

      <ScrollView
        className="flex-1 gap-3 px-4"
        contentContainerStyle={{ paddingBottom: 30 }}
        showsVerticalScrollIndicator={false}
      >
        <ScrollView
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          style={{ marginTop: 18 }}
          onMomentumScrollEnd={(event) => {
            const index = Math.round(
              event.nativeEvent.contentOffset.x / (width - 20)
            );
            setActiveBannerIndex(index);
          }}
        >
          {BANNER.map((banner) => (
            <View
              key={banner.id}
              style={{
                width: width - 32,
                height: 190,
                marginRight: 12,
                borderRadius: 16,
                overflow: "hidden",
              }}
            >
              <Image
                source={banner.image}
                style={{
                  width: "100%",
                  height: "100%",
                }}
                resizeMode="cover"
              />

              <View className="absolute bottom-4 left-4 right-4">
                <Text className="max-w-[75%] text-2xl font-extrabold text-white">
                  {banner.title}
                </Text>

                <Text className="mt-1 text-white/90">
                  {banner.subtitle}
                </Text>

                <TouchableOpacity
                  className="mt-4 self-start rounded-full bg-white px-4 py-2.5"
                  onPress={()=> router.push('/product/shop')}
                >
                  <Text
                    className="font-bold"
                    style={{ color: COLORS.primary }}
                  >
                    Browse Menu
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </ScrollView>

        {/* Slide Indicators */}
        <View className="flex-row justify-center mt-4 gap-2">
          {BANNER.map((_, index) => (
            <View
              key={index}
              className={`h-2 rounded-full ${
                index === activeBannerIndex
                  ? "w-6 bg-orange-950"
                  : "w-2 bg-white"
              }`}
            />

          ))}
        </View>

        
        {/*category section */}
      <View className='mt-8'>
          <View className='flex-row justify-between items-center mb-4'>
            <Text className='text-xl font-bold text-primary'>
              Categories
            </Text>
            <TouchableOpacity onPress={() => router.push('/product/shop')} >
               <Text className='font-medium text-base mr-2' style={{color: COLORS.accent}}>               See Menu
            </Text>
            </TouchableOpacity>
          </View>
        </View>

         {/* category scroll */}
        <ScrollView
    horizontal
    showsHorizontalScrollIndicator={false}
    contentContainerStyle={{ paddingRight: 6}}
  >
    {CATEGORY.map((cat) => (
      <TouchableOpacity
        key={cat.id}
        onPress={() => setSelectedCategory(cat.id)}
        className="mr-4 items-center"
      >
        <View className="w-20 h-20 rounded-xl justify-center items-center"
          style={{
            backgroundColor:
              selectedCategory === cat.id
                ? COLORS.accent
                : COLORS.surface,
          }}
        >
          <Image
            source={cat.image}
            style={{
              width: 40,
              height: 40,
            }}
            resizeMode="contain"
          />
        </View>

        <Text className="mt-2 font-medium" style={{
            color:
              selectedCategory === cat.id
                ? COLORS.secondary
                : COLORS.primary
          }}
        >
          {cat.name}
        </Text>
          {/*the underline section of the app */}
        <View className="mt-1 w-10 h-[2px] rounded-full"
          style={{width: selectedCategory === cat.id ? 64 : 0, backgroundColor:COLORS.background}}
        />
      </TouchableOpacity>
    ))}
  </ScrollView>

  <View className="flex-row justify-between mt-5">
    <Text className="font-bold text-xl"> Popular</Text>
    <TouchableOpacity onPress={()=> router.push('/product/shop')}>
     <Text  className="mr-3" style={{color:COLORS.accent}}>See Menu</Text>
     </TouchableOpacity>
  </View>
   <View >
   {loading ?  (
            <ActivityIndicator size={'large'}  color={COLORS.primary}  />
            
          ) : (
            <View className='mt-5 flex-row flex-wrap justify-between'>
              
              {(products.length ? products : POPULAR.slice(0, 4)).map((product) => (
      
                <ProductCard
                  key={product.id}
                  product={product}

                />
              ))}
            </View>
          )}
        </View>
  </ScrollView>


    </SafeAreaView>
  );
}
