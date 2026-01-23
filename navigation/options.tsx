import { Ionicons } from "@expo/vector-icons";
import { Text } from "react-native";

type NavParam = { navigation?: any };

export const homeNavOptions = ({ navigation }: NavParam) => {
  return {
    headerTintColor: "#cbd5e1",
    headerStyle: { backgroundColor: "#05172a" },
    headerTitle: "Home",
    headerTitleAlign: "center" as const,

    headerRight: () => (
      <Ionicons
        name="menu-outline"
        size={32}
        color="white"
        onPress={() => navigation?.toggleDrawer?.()}
      />
    ),

    headerLeft: () => (
      <Text style={{ color: "white", fontSize: 20, paddingLeft: 5 }}>Logo</Text>
    ),
  };
};

export const ProfileNavOptions = ({ navigation }: NavParam) => {
  return {
    headerTintColor: "#cbd5e1",
    headerStyle: { backgroundColor: "#05172a" },
    headerTitle: "Profiles",
    headerTitleAlign: "center" as const,
    headerRight: () => (
      <Ionicons
        name="menu-outline"
        size={42}
        color="white"
        onPress={() => navigation?.toggleDrawer?.()}
      />
    ),
    headerLeft: () => (
      <Text style={{ color: "white", fontSize: 20, paddingLeft: 5 }}>Logo</Text>
    ),
  };
};

export const scannerNavOptions = ({ navigation }: NavParam) => {
  return {
    headerTintColor: "#cbd5e1",
    headerStyle: { backgroundColor: "#05172a" },
    headerTitle: "Scanner",
    headerTitleAlign: "center" as const,
    headerRight: () => (
      <Ionicons
        name="menu-outline"
        size={42}
        color="white"
        onPress={() => navigation?.toggleDrawer?.()}
      />
    ),
    headerLeft: () => (
      <Text style={{ color: "white", fontSize: 20, paddingLeft: 5 }}>Logo</Text>
    ),
  };
};
