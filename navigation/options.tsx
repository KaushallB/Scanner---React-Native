import { Ionicons } from "@expo/vector-icons";
import { Image, View, TouchableOpacity } from "react-native";

type NavParam = { navigation?: any };

export const homeNavOptions = ({ navigation }: NavParam) => {
  return {
    headerTintColor: "#cbd5e1",
    headerStyle: { backgroundColor: "#05172a" },
    headerTitle: "Home",
    headerTitleAlign: "center" as const,
    headerLeft: () => (
      <Image source={require('../assets/images/logo.png')} style={{ width: 32, height: 32, marginLeft: 10 }} />
    ),
    headerRight: () => (
      <Ionicons
        name="menu-outline"
        size={32}
        color="white"
        onPress={() => navigation?.toggleDrawer?.()}
      />
    ),
  };
};

export const scannerNavOptions = ({ navigation }: NavParam) => {
  return {
    headerTintColor: "#cbd5e1",
    headerStyle: { backgroundColor: "#05172a" },
    headerTitle: "Scanner",
    headerTitleAlign: "center" as const,
    headerLeft: () => (
      <TouchableOpacity onPress={() => navigation?.toggleDrawer?.()}>
        <Ionicons name="arrow-back" size={24} color="white" />
      </TouchableOpacity>
    ),
    headerRight: () => (
      <Ionicons
        name="menu-outline"
        size={32}
        color="white"
        onPress={() => navigation?.toggleDrawer?.()}
      />
    ),
  };
};
