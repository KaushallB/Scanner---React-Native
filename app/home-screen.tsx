import EventList from "@/components/events/event-list";
import { useNavigation } from "@react-navigation/native";
import { StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const HomeScreen = () => {
  const navigation = useNavigation();
  return (
    <SafeAreaView style={styles.screen}>
      <EventList />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#222",
  },

  homeBox: {
    margin: 20,
    borderRadius: 10,
    alignItems: "center",
},

  menuButton: {
    alignSelf: "flex-start",
    marginBottom: 10,
  },

  menuText: {
    color: "white",
    fontSize: 18,
  },

  text: {
    color: "white",
    fontSize: 20,
    marginBottom: 10,
  },

  list: {
    flex: 1,
    marginHorizontal: 20,
  },

  item: {
    backgroundColor: "#333",
    padding: 10,
    marginBottom: 10,
    borderRadius: 5,
  },

  itemTitle: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  },

  itemDesc: {
    color: "lightgray",
    fontSize: 14,
  },
});

export default HomeScreen;
