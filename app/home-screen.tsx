import EventList from "@/components/events/event-list";
import { useNavigation } from "@react-navigation/native";
import { useEffect, useState } from "react";
import { Button, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const HomeScreen = () => {
  const [data, setData] = useState([]);
  const [refresh, setRefresh] = useState(false);

  const navigation = useNavigation();

  const handleRefresh = () => {
    console.log("rereshing");
    setRefresh((prevState) => !prevState);
  };

  useEffect(() => {
    fetchData();
  }, [refresh]);

  const fetchData = async () => {
    try {
      const response = await fetch(
        `${process.env.EXPO_PUBLIC_API_BASE_URL}/api/events/`,
      );
      const data = await response.json();
      console.log("Data parsed:", data);
      setData(data);
    } catch (error) {
      console.error("Fetch error:", error);
    }
  };

  return (
    <SafeAreaView style={styles.screen}>
      <Button
        onPress={() => navigation.navigate("New Event")}
        title="Add New Event"
      />
      <EventList data={data} onRefresh={handleRefresh} />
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
