import NewEventScreen from "@/app/newscreen";
import ProfileDetailScreen from "@/profiles/profile-details";
import ProfileScreen from "@/profiles/profile-screen";
import QRGeneratorScreen from "@/app/qr-generator";
import { Ionicons } from "@expo/vector-icons";
import {
  createBottomTabNavigator,
} from "@react-navigation/bottom-tabs";
import { HeaderBackButton } from "@react-navigation/elements";
import { createStackNavigator } from "@react-navigation/stack";
import Scanner from "../app/scanner";
import {
  homeNavOptions,
  ProfileNavOptions,
  scannerNavOptions,
} from "./options";
import HomeTabs from "./tabs";

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

const HomeStack = () => (
  <Stack.Navigator>
    <Stack.Screen
      name="HomeScreen"
      component={HomeTabs}
      options={homeNavOptions}
    />
    <Stack.Screen
      name="New Event"
      component={NewEventScreen}
      options={({ navigation }) => ({
        ...homeNavOptions({ navigation }),
        headerLeft: () => (
          <HeaderBackButton
            tintColor="white"
            onPress={() => navigation.goBack()}
          />
        ),
      })}
    />
  </Stack.Navigator>
);

const ScannerStack = () => (
  <Stack.Navigator>
    <Stack.Screen
      name="ScannerScreen"
      component={Scanner}
      options={scannerNavOptions}
    />
    <Stack.Screen
      name="New Event"
      component={NewEventScreen}
      options={homeNavOptions}
    />
  </Stack.Navigator>
);

const ProfileStack = () => (
  <Stack.Navigator>
    <Stack.Screen
      name="Profiles"
      component={ProfileScreen}
      options={ProfileNavOptions}
    />
    <Stack.Screen name="Profile" component={ProfileDetailScreen} />
  </Stack.Navigator>
);

export const MyDrawer = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: { backgroundColor: '#222' },
        tabBarActiveTintColor: 'white',
        tabBarInactiveTintColor: 'gray',
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeStack}
        options={{
          title: "Home",
          tabBarIcon: ({ color, size }) => <Ionicons name="home" size={size} color={color} />,
        }}
      />
      <Tab.Screen
        name="Scanner"
        component={ScannerStack}
        options={{
          title: "Scanner",
          tabBarIcon: ({ color, size }) => <Ionicons name="qr-code-outline" size={size} color={color} />,
        }}
      />
      <Tab.Screen
        name="ProfileStack"
        component={ProfileStack}
        options={{
          title: "Profile",
          tabBarIcon: ({ color, size }) => <Ionicons name="person-outline" size={size} color={color} />,
        }}
      />
      <Tab.Screen
        name="QRGenerator"
        component={QRGeneratorScreen}
        options={{
          title: "Generate",
          tabBarIcon: ({ color, size }) => <Ionicons name="qr-code" size={size} color={color} />,
        }}
      />
    </Tab.Navigator>
  );
};
