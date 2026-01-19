import { router } from "expo-router";
import { StyleSheet, Text, TouchableOpacity } from "react-native";

const EventItem = ({ id, title, description }) => {
  return (
    <TouchableOpacity
      style={styles.card}
      onPress={() => router.push('/scanner?eventId=' + id + '&title=' + encodeURIComponent(title) + '&description=' + encodeURIComponent(description))}
    >
      <Text style={styles.text}>{title}</Text>
      <Text style={styles.text}>{description}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderColor: "#c5c5c5",
    borderRadius: 10,
    marginVertical: 5,
    padding: 30,
  },
  text: {
    color: "white",
  },
});

export default EventItem;
