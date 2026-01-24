import { Ionicons } from "@expo/vector-icons";
import { Image, View, TouchableOpacity } from "react-native";

type NavParam = { navigation?: any };

export const homeNavOptions = ({ navigation }: NavParam) => {
  return {
    headerTintColor: "black",
    headerStyle: { backgroundColor: "white" },
    headerTitle: "Home",
    headerTitleAlign: "center" as const,
    headerLeft: () => (
      <Image source={require('../assets/images/logo.png')} style={{ width: 32, height: 32, marginLeft: 10 }} />
    ),
    headerRight: () => (
      <Ionicons
        name="menu-outline"
        size={32}
        color="black"
        onPress={() => navigation?.toggleDrawer?.()}
      />
    ),
  };
};

export const scannerNavOptions = ({ navigation }: NavParam) => {
  return {
    headerTintColor: "black",
    headerStyle: { backgroundColor: "white" },
    headerTitle: "Scanner",
    headerTitleAlign: "center" as const,
    headerLeft: () => (
      <TouchableOpacity onPress={() => navigation?.toggleDrawer?.()}>
        <Ionicons name="arrow-back" size={24} color="black" />
      </TouchableOpacity>
    ),
    headerRight: () => (
      <Ionicons
        name="menu-outline"
        size={32}
        color="black"
        onPress={() => navigation?.toggleDrawer?.()}
      />
    ),
  };
};

export const ProfileNavOptions = ({ navigation }: NavParam) => {
  return {
    headerTintColor: "black",
    headerStyle: { backgroundColor: "white" },
    headerTitle: "Profiles",
    headerTitleAlign: "center" as const,
    headerLeft: () => (
      <TouchableOpacity onPress={() => navigation?.toggleDrawer?.()}>
        <Ionicons name="arrow-back" size={24} color="black" />
      </TouchableOpacity>
    ),
    headerRight: () => (
      <Ionicons
        name="menu-outline"
        size={32}
        color="black"
        onPress={() => navigation?.toggleDrawer?.()}
      />
    ),
  };
};
