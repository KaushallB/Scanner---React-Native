import { useNavigation } from "@react-navigation/native";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

type EventItemProps = { id: number | string; name: string; description?: string; qrCode?: string };

const EventItem = ({ id, name, description, qrCode }: EventItemProps) => {
  const navigation = useNavigation<any>();
  return (
    <TouchableOpacity
      style={styles.card}
      onPress={() => {
        console.log("Navigating with params:", { eventId: id, name, description });
        // Navigate to drawer level first, then to scanner
        navigation.getParent()?.navigate("Scanner", {
          screen: "ScannerScreen",
          params: {
            eventId: id,
            name,
            description,
          }
        });
      }}
    >
      <View>
        <Text>{name}</Text>
        <Text>{description}</Text>
      </View>
      <Image style={{ width: 100, height: 100 }} source={{ uri: qrCode }} />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    backgroundColor: "white",
    alignItems: "center",
    justifyContent: "space-around",
    borderWidth: 1,
    borderColor: "#c5c5c5",
    borderRadius: 10,
    marginVertical: 5,
    padding: 30,
  },
});

export default EventItem;
