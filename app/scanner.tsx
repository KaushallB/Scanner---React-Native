import { useRoute } from "@react-navigation/native";
import { StyleSheet, Text, View } from "react-native";

const Scanner = () => {
  const route = useRoute();
  const { eventId, title, description } = route.params || {};

  return (
    <View style={styles.screen}>
      <Text style={styles.text}>This is event detail screen for {eventId}</Text>
      <Text style={styles.text}>{title}</Text>
      <Text style={styles.text}>{description}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  screen: {
    padding: 40,
  },
  text: {
    color: "white",
    fontSize: 20,
  },
});

export default Scanner;
