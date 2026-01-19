import { Ionicons } from "@expo/vector-icons";
import { Text } from "react-native";

export const homeNavOptions = ({ navigation }) => {
  return {
    headerTintColor: "#cbd5e1",
    headerStyle: { backgroundColor: "#05172a" },
    headerTitle: "Home",
    headerTitleAlign: "center",

    headerRight: () => (
      <Ionicons
        name="menu-outline"
        size={32}
        color="white"
        onPress={() => navigation.toggleDrawer()}
      />
    ),

    headerLeft: () => (
      <Text style={{ color: "white", fontSize: 20, paddingLeft: 5 }}>Logo</Text>
    ),
  };
};

export const ProfileNavOptions = ({ navigation }) => {
  return {
    headerTintColor: "#cbd5e1",
    headerStyle: { backgroundColor: "#05172a" },
    headerTitle: 'Profiles',
    headerRight: () => (
      <Ionicons
        name="menu-outline"
        size={32}
        color="white"
        onPress={() => navigation.toggleDrawer()}
      />
    ),
    headerLeft: () => (
      <Text style={{ color: "white", fontSize: 20, paddingLeft: 5 }}>Logo</Text>
    ),
  };
};

export const scannerNavOptions = ({ navigation }) => {
  return {
    headerTintColor: "#cbd5e1",
    headerStyle: { backgroundColor: "#05172a" },
    headerTitle: 'Scanner',
    headerRight: () => (
      <Ionicons
        name="menu-outline"
        size={32}
        color="white"
        onPress={() => navigation.toggleDrawer()}
      />
    ),
    headerLeft: () => (
      <Text style={{ color: "white", fontSize: 20, paddingLeft: 5 }}>Logo</Text>
    ),
  };
};
