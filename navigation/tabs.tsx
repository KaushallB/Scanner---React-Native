import HomeScreen from "@/app/home-screen";
import QrCode from "@/app/qr-code-screen";
import ProfileDetailScreen from "@/profiles/profile-details";
import { Ionicons } from "@expo/vector-icons";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

const Tab = createBottomTabNavigator();

const HomeTabs = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: {
          backgroundColor: "#1e293b",
          borderTopWidth: 1,
          borderTopColor: "#334155",
        },
        tabBarActiveTintColor: "#fbbf24",
        tabBarInactiveTintColor: "#94a3b8",
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;
          if (route.name === "HomeTabs") {
            iconName = focused ? "home" : "home-outline";
          } else if (route.name === "Qr-Code") {
            iconName = focused ? "qr-code-outline" : "qr-code-outline";
          } else if (route.name === "Profile") {
            iconName = focused ? "person" : "person-outline";
          }

          return (
            <Ionicons name={iconName} size={focused ? 28 : 24} color={color} />
          );
        },
      })}
    >
      <Tab.Screen
        name="HomeTabs"
        options={{
          title: "Home",
        }}
        component={HomeScreen}
      />
      <Tab.Screen name="Qr-Code" component={QrCode} />
      <Tab.Screen name="Profile" component={ProfileDetailScreen} />
    </Tab.Navigator>
  );
};

export default HomeTabs;
