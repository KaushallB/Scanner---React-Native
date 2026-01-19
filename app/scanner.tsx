import { useLocalSearchParams } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

const Scanner = () => {
  const { eventId, title, description } = useLocalSearchParams();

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
    padding: 20,
  },
  text: {
    color: "white",
    fontSize: 20,
  },
});

export default Scanner;
