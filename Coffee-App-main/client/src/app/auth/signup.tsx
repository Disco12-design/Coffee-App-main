import {
  View,
  Text,
  Image,
  TextInput,
  Pressable,
  TouchableOpacity,
} from "react-native";
import React, { useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { COLORS } from "../../../constants";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

export default function Signup() {
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();

  return (
    <SafeAreaView
      className="flex-1"
      edges={["top"]}
      style={{ backgroundColor: COLORS.surface }}
    >
      <TouchableOpacity onPress={()=> router.back()} className="absolute top-10 ml-5 py-4 px-4 rounded-full  " style={{backgroundColor:COLORS.accent}}>
        
        <Image
          source={require("../../../assets/welcome/arrow.png")}
          className="w-4 h-4 "
          
        />
      </TouchableOpacity>
      <View className="flex-1 items-center mb-40">
        <Image
          source={require("../../../assets/welcome/welcome-1.png")}
          className="w-[25%] h-[25%]"
        />

        <View className="absolute top-1/4 items-center ">
          <Text className="text-xl font-medium">
            Join us and experience amazing coffee
          </Text>
        </View>

        {/*first name section*/}
        <View className="absolute top-1/3 mt-14 w-[85%]">
          <Text className="text-sm font-medium mb-2">Full Name</Text>
          <View className="relative justify-center">
            <Ionicons
              name="person"
              size={20}
              color="#4A2C1D"
              style={{ position: "absolute", left: 14, zIndex: 1 }}
            />
            <TextInput
              accessibilityLabel="Full name"
              placeholder="Enter your full name…"
              placeholderTextColor="#4A2C1D"
              autoCapitalize="words"
              autoCorrect={false}
              className="w-full h-12 pl-11 pr-4 rounded-xl border border-gray-300 bg-white text-base"
            />
          </View>

          {/*email section*/}
          <Text className="text-sm font-medium mb-2 mt-4">Email Address</Text>
          <View className="relative justify-center">
            <Ionicons
              name="mail"
              size={20}
              color="#4A2C1D"
              style={{ position: "absolute", left: 14, zIndex: 1 }}
            />
            <TextInput
              accessibilityLabel="Email address"
              placeholder="you@example.com…"
              placeholderTextColor="#4A2C1D"
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              className="w-full h-12 pl-11 pr-12 rounded-xl border border-gray-300 bg-white text-base"
            />
          </View>

          {/*password section*/}
          <Text className="text-sm font-medium mb-2 mt-4">Password</Text>
          <View className="relative justify-center ">
            <Ionicons
              name="lock-closed"
              size={20}
              color="#4A2C1D"
              style={{ position: "absolute", left: 14, zIndex: 1 }}
            />
            <TextInput
              accessibilityLabel="Password"
              placeholder="At least 8 characters…"
              placeholderTextColor="#4A2C1D"
              secureTextEntry={!showPassword}
              autoCapitalize="none"
              autoCorrect={false}
              className="w-full h-12 pl-11 pr-12 rounded-xl border border-gray-300 bg-white text-base"
            />
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={showPassword ? "Hide password" : "Show password"}
              onPress={() => setShowPassword((prev) => !prev)}
              className="absolute right-4"
            >
              <Ionicons
                name={showPassword ? "eye-off" : "eye"}
                size={20}
                color="#4A2C1D"
              />
            </Pressable>
          </View>

          <TouchableOpacity
            accessibilityRole="button"
            onPress={() => router.replace("/(tabs)")}
            className="flex-row gap-2 items-center justify-center mt-8 rounded-xl py-5"
            style={{ backgroundColor: COLORS.primary }}
          >
            <Ionicons name="cafe" size={24} color={COLORS.surface} />
            <Text style={{ color: COLORS.border }}>Create Account</Text>
          </TouchableOpacity>

          <TouchableOpacity
            className="flex-row gap-2 items-center justify-center mt-8 rounded-xl py-5"
            style={{ backgroundColor: COLORS.background }}
          >
            <Image
              source={require("../../../assets/welcome/google.png")}
              className="w-5 h-5"
            />
            <Text style={{ color: COLORS.secondary }}>
              Continue with Google
            </Text>
          </TouchableOpacity>

          <View className="justify-center items-center mt-4 flex-row gap-2">
            <Text>Already have an account?</Text>
            <Pressable onPress={() => router.replace("/auth/login")}>
              <Text className="font-bold" style={{ color: COLORS.accent }}>
                Log In
              </Text>
            </Pressable>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}
