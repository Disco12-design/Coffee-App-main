import { View, Text, ScrollView, Image, TouchableOpacity } from "react-native";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import Header from "../../../components/Header";
import { dummyUser } from "@/assets/assets";
import { COLORS, PROFILE_MENU } from "../../../constants";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

export default function profile() {
  return (
    <SafeAreaView className="flex-1" style={{ backgroundColor: COLORS.background }} edges={["top"]}>
      <Header title="Profile" />
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {/* Header / identity card */}
        <View
          className="items-center pt-8 pb-10 rounded-b-[32px]"
          style={{
            backgroundColor: COLORS.secondary,
            shadowColor: "#000",
            shadowOpacity: 0.12,
            shadowOffset: { width: 0, height: 6 },
            shadowRadius: 12,
            elevation: 4,
          }}
        >
          <View
            className="p-1 rounded-full"
            style={{ backgroundColor: COLORS.background, borderWidth: 3, borderColor: COLORS.accent }}
          >
            <Image
              source={{ uri: dummyUser.imageUrl }}
              className="w-32 h-32 rounded-full"
            />
          </View>

          <Text
            className="text-2xl font-bold mt-4"
            style={{ color: COLORS.border }}
          >
            {dummyUser.firstName} {dummyUser.lastName}
          </Text>

          <View
            className="flex-row items-center gap-1 mt-2 px-3 py-1 rounded-full"
            style={{ backgroundColor: COLORS.surface+ "33" }}
          >
            <Ionicons name="mail-outline" size={14} color={COLORS.background} />
            <Text
              className="text-sm font-medium"
              style={{ color: COLORS.background }}
            >
              {dummyUser.email}
            </Text>
          </View>
        </View>

        {/* Menu section */}
        <View className="px-5 mt-6">
          <Text
            className="text-xs font-semibold uppercase tracking-wider mb-3 ml-1"
            style={{ color: COLORS.accent }}
          >
            Account
          </Text>

          <View
            className="rounded-2xl overflow-hidden"
            style={{
              backgroundColor: COLORS.surface,
              shadowColor: "#000",
              shadowOpacity: 0.06,
              shadowOffset: { width: 0, height: 3 },
              shadowRadius: 8,
              elevation: 2,
            }}
          >
            {PROFILE_MENU.map((item, index) => (
              <TouchableOpacity
                key={item.id}
                activeOpacity={0.7}
                className={`flex-row items-center px-4 py-4 ${
                  index !== PROFILE_MENU.length - 1
                    ? "border-b"
                    : ""
                }`}
                style={
                  index !== PROFILE_MENU.length - 1
                    ? { borderColor: COLORS.background }
                    : undefined
                }
                onPress={() => router.push(item.route as any)}
              >
                <View
                  className="w-10 h-10 rounded-full items-center justify-center mr-3"
                  style={{ backgroundColor: COLORS.background + "1A" }}
                >
                  <Ionicons
                    name={item.icon as any}
                    size={18}
                    color={COLORS.secondary}
                  />
                </View>

                <View className="flex-row items-center justify-between flex-1">
                  <Text
                    className="text-[15px] font-medium"
                    style={{ color: COLORS.primary }}
                  >
                    {item.title}
                  </Text>

                  <Ionicons
                    name="chevron-forward"
                    size={18}
                    color={COLORS.secondary}
                  />
                </View>
              </TouchableOpacity>
            ))}
          </View>

          {/* Logout */}
          <TouchableOpacity
            className="items-center mt-6 mb-4 py-4 rounded-2xl"
            style={{ backgroundColor: COLORS.secondary}}
            onPress={() => router.replace("/auth/login")}
            accessibilityRole="button"
            accessibilityLabel="Log out"
          >
            <View className="flex-row items-center gap-2">
              <Ionicons name="log-out-outline" size={18} color={COLORS.accent} />
              <Text
                className="font-semibold text-[15px]"
                style={{ color: COLORS.background }}
              >
                Logout
              </Text>
            </View>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
