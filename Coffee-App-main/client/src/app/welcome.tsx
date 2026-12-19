import { View, Text, Image, TouchableOpacity } from "react-native";
import React from "react";
import { COLORS } from "../../constants";
import { useRouter } from "expo-router";


function hexToRgba(hex: string, alpha: number) {
  const clean = hex.replace("#", "");
  const bigint = parseInt(clean, 16);
  const r = (bigint >> 16) & 255;
  const g = (bigint >> 8) & 255;
  const b = bigint & 255;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

export default function Welcome() {
  const router = useRouter();
  return (
    <View
      className="flex-1"
      style={{ backgroundColor: COLORS.surface, overflow: "hidden" }}
    >
      {/* Soft decorative shapes */}
      <View
        pointerEvents="none"
        style={{
          position: "absolute",
          top: -78,
          right: -58,
          width: 190,
          height: 190,
          borderRadius: 95,
          backgroundColor: hexToRgba(COLORS.primary, 0.18),
        }}
      />
      <View
        pointerEvents="none"
        style={{
          position: "absolute",
          top: 214,
          left: -54,
          width: 112,
          height: 112,
          borderRadius: 56,
          borderWidth: 1,
          borderColor: hexToRgba(COLORS.primary, 0.13),
        }}
      />
      <View
        pointerEvents="none"
        style={{
          position: "absolute",
          bottom: 116,
          left: -70,
          width: 210,
          height: 92,
          borderTopRightRadius: 120,
          borderTopLeftRadius: 120,
          backgroundColor: hexToRgba(COLORS.accent, 0.14),
        }}
      />
      <View
        pointerEvents="none"
        style={{
          position: "absolute",
          top: 255,
          right: 20,
          width: 15,
          height: 26,
          borderRadius: 20,
          backgroundColor: hexToRgba(COLORS.secondary, 0.18),
          transform: [{ rotate: "35deg" }],
        }}
      />
      <View
        pointerEvents="none"
        style={{
          position: "absolute",
          top: 283,
          right: 48,
          width: 12,
          height: 21,
          borderRadius: 20,
          backgroundColor: hexToRgba(COLORS.accent, 0.45),
          transform: [{ rotate: "-20deg" }],
        }}
      />

      {/* Logo / Top Image */}
      <View className="items-center pt-8">
        <Image
          source={require("../../assets/welcome/welcome-1.png")}
          style={{
            width: 220,
            height: 220,
          }}
          resizeMode="contain"
        />
      </View>

      {/* Main Heading */}
      <View className="absolute top-[32%] left-0">
        <Text
          className="text-4xl font-extrabold ml-5"
          style={{ color: COLORS.primary }}
        >
          Good Coffee.
        </Text>

        <Text
          className="text-4xl font-extrabold ml-5"
          style={{ color: COLORS.primary }}
        >
          Good moments.
        </Text>
      </View>

      {/* Description */}
      <View className="absolute top-[50%] left-0 ml-5">
        <Text className="text-xl font-light" style={{ color: COLORS.primary }}>
          Discover your favorite coffee{"\n"}
          and order it exactly how{"\n"}
          you like it.
        </Text>
      </View>

      {/* Coffee Image - Bottom Right, with a coffee "fill" behind it */}
      <View className=" flex-1 items-end mr-2 justify-end mb-30 ">
        <View style={{ width: 200, height: 200 }}>
          {/* Coffee fill glow, clipped to a mug shape */}
          <View
            style={{
              position: "absolute",
              bottom: 6,
              alignSelf: "center",
              width: 130,
              height: 130,
              borderRadius: 65,
              overflow: "hidden",
              backgroundColor: hexToRgba(COLORS.primary, 0.06),
              borderWidth: 2,
              borderColor: hexToRgba(COLORS.primary, 0.15),
            }}
          >
            <View
              style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                height: "75%",
                backgroundColor: hexToRgba(COLORS.primary, 0.85),
              }}
            />
          </View>

          {/* Actual coffee image on top */}
          <Image
            source={require("../../assets/welcome/welcome-4.png")}
            style={{ width: 200, height: 200 }}
            resizeMode="cover"
          />
        </View>
      </View>

      <TouchableOpacity
        accessibilityRole="button"
        onPress={() => router.push("/auth/login")}
        className="py-4 mx-5 rounded-2xl items-center"
        style={{ backgroundColor: COLORS.primary }}
      >
        <Text
          className="text-base font-semibold"
          style={{ color: COLORS.surface }}
        >
          Log In
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        accessibilityRole="button"
        onPress={() => router.push("/auth/signup")}
        className="py-4 mx-5 mt-3 mb-6 rounded-2xl items-center"
        style={{ borderWidth: 1.5, borderColor: COLORS.primary }}
      >
        <Text
          className="text-base font-semibold"
          style={{ color: COLORS.primary }}
        >
          Create account
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        accessibilityRole="button"
        onPress={() => router.push("/(tabs)")}
        className="mb-6 items-center"
      >
        <Text className="text-sm font-bold" style={{ color: COLORS.accent }}>
          Browse Menu as a Guest
        </Text>
      </TouchableOpacity>
    </View>
  );
}
