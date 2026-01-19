import { createDrawerNavigator } from "@react-navigation/drawer";
import { createStackNavigator } from "@react-navigation/stack";
import HomeScreen from "../app/home-screen";
import { homeNavOptions, scannerNavOptions } from "./options";
import Scanner from "../app/scanner";

const Drawer = createDrawerNavigator();
const Stack = createStackNavigator();

const HomeStack = () => (
  <Stack.Navigator>
    <Stack.Screen
      name="HomeScreen"
      component={HomeScreen}
      options={homeNavOptions}
    />
  </Stack.Navigator>
);

const ScannerStack = () => (
  <Stack.Navigator>
    <Stack.Screen name="Scanner" component={Scanner} options={scannerNavOptions} />
  </Stack.Navigator>
);

export const MyDrawer = () => {
  return (
    <Drawer.Navigator screenOptions={{ headerShown: false }}>
      <Drawer.Screen name="Home" component={HomeStack} />
      <Drawer.Screen name="Scanner" component={ScannerStack} />
    </Drawer.Navigator>
  );
};
