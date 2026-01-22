import { useNavigation } from "@react-navigation/native";
import { Button, StyleSheet, Text, View } from "react-native";

const ProfileScreen = () => {
  const navigation = useNavigation<any>();

  return (
    <View style={styles.container}>
      <Text style={styles.text}> Profile Screen </Text>
      <Button
        title="Profile"
        onPress={() => navigation.navigate("Profile", { profileId: 1 })}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#05172a",
    padding: 20,
  },
  text: {
    color: "white",
    fontSize: 20,
    marginBottom: 20,
  },
});

export default ProfileScreen;
