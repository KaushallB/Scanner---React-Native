import { HeaderBackButton } from "@react-navigation/elements";
import { useNavigation, useRoute } from "@react-navigation/native";
import { useLayoutEffect } from "react";
import { StyleSheet, Text, View } from "react-native";

const Scanner = () => {
  const route = useRoute();
  const navigation = useNavigation();

  const { eventId, title, description } = route.params || {};

  useLayoutEffect(() => {
    navigation.setOptions({
      headerTitle: "New Title",
      headerTitleAlign: "center",
      headerLeft: () => (
        <HeaderBackButton
          tintColor="white"
          onPress={() => navigation.goBack()}
        />
      ),
    });
  }, []);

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
