import { HeaderBackButton } from "@react-navigation/elements";
import { useNavigation, useRoute } from "@react-navigation/native";
import { useLayoutEffect } from "react";
import { StyleSheet, Text, View } from "react-native";

const Scanner = () => {
  const route = useRoute();
  const navigation = useNavigation();

  console.log("Scanner route params:", route.params);

  const { eventId, name, description } = route.params || {};

  console.log("Extracted params:", { eventId, name, description });

  useLayoutEffect(() => {
    navigation.setOptions({
      headerTitle: name,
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
      <Text style={styles.text}>{name}</Text>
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
    fontSize: 14,
  },
});

export default Scanner;
