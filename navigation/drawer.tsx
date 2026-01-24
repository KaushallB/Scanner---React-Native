import NewEventScreen from "@/app/newscreen";
import ProfileDetailScreen from "@/profiles/profile-details";
import ProfileScreen from "@/profiles/profile-screen";
import QRGeneratorScreen from "@/app/qr-generator";
import { Ionicons } from "@expo/vector-icons";
import {
  createBottomTabNavigator,
} from "@react-navigation/bottom-tabs";
import { createDrawerNavigator, DrawerItemList, DrawerItem } from '@react-navigation/drawer';
import { HeaderBackButton } from "@react-navigation/elements";
import { createStackNavigator } from "@react-navigation/stack";
import { SafeAreaView, View, Linking, Image, Text, StyleSheet } from 'react-native';
import Scanner from "../app/scanner";
import {
  homeNavOptions,
  scannerNavOptions,
  ProfileNavOptions,
} from "./options";
import HomeTabs from "./tabs";

const Tab = createBottomTabNavigator();
const Drawer = createDrawerNavigator();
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
            tintColor="black"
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

const TabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: { backgroundColor: 'white' },
        tabBarActiveTintColor: 'black',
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

export const MyDrawer = () => {
  return (
    <Drawer.Navigator
      drawerContent={(props) => {
        return (
          <SafeAreaView
            style={{ flex: 1, paddingTop: 20, backgroundColor: 'white' }}
          >
            <View
              style={{
                justifyContent: "center",
                alignItems: "center",
                height: 140,
              }}
            >
              <Image
                style={{ width: 100, resizeMode: "contain" }}
                source={require("../assets/images/logo.png")}
              />
            </View>

            <DrawerItemList {...props} />
            <DrawerItem
              label="More Info"
              onPress={() =>
                Linking.openURL("https://kaushalbikramgajmer.com.np/")
              }
              icon={() => (
                <Ionicons name="information" size={22} color="black" />
              )}
              labelStyle={{ color: 'black' }}
            />
          </SafeAreaView>
        );
      }}
      screenOptions={{
        headerShown: false,
        drawerActiveTintColor: "black",
        drawerInactiveTintColor: "black",
        drawerActiveBackgroundColor: "lightgray",
      }}
    >
      <Drawer.Screen
        name="Main"
        component={TabNavigator}
        options={{
          title: "Main",
          drawerIcon: () => <Ionicons name="home" size={22} color="black" />,
        }}
      />
    </Drawer.Navigator>
  );
};

const styles = StyleSheet.create({});
