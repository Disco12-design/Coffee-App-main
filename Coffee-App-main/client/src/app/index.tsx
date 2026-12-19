
import { ImageBackground, StyleSheet, Text, View } from "react-native";
import { useRouter } from "expo-router";
  import { useEffect } from "react";


export default function SplashScreen() {
  
    const router = useRouter();
  useEffect(() => {
    const timer = setTimeout(() => router.replace("./welcome"));
    return () => clearTimeout(timer);
  }, [router]);

 
  return (
  
    <ImageBackground 
      source={require("../../assets/welcome/welcome-3.png")} className="w-full h-full"
      resizeMode="cover"
    >
      <View className="absolute inset-0 bg-black/20"/>
    
    </ImageBackground>
    
  );
}


