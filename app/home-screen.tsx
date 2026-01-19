import EventList from "@/components/events/event-list";
import { StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const HomeScreen = () => {
  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.homeBox}>
        <Text style={styles.text}>Home</Text>
      </View>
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
    backgroundColor: "#444",
    padding: 15,
    margin: 20,
    borderRadius: 10,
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
