import { useState } from "react";
import { Button, StyleSheet, TextInput, View, Text, TouchableOpacity, Alert } from "react-native";

const NewEventScreen = () => {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [date, setDate] = useState(new Date());


  const handleAddEvent = async () => {
    const d = date.toISOString().slice(0, 10);

    const data = {
      name,
      description,
      date: d,
    };

    try {
      const response = await fetch(
        `${process.env.EXPO_PUBLIC_API_BASE_URL}/api/events/`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(data),
        },
      );

      const res = await response.json();
      Alert.alert('Success', 'Event added successfully!');
      console.log(res);
    } catch (error) {
      console.error("Error adding event:", error);
    }
  };

  return (
    <View style={styles.screen}>
      <TextInput
        value={name}
        onChangeText={setName}
        placeholder="Name"
        style={styles.input}
      />
      <TextInput
        value={description}
        onChangeText={setDescription}
        placeholder="Description"
        multiline={true}
        style={styles.input}
      />
      <TextInput
        value={date.toLocaleString()}
        onChangeText={setDate}
        placeholder="Date"
        style={styles.input}
      />
      <Button onPress={handleAddEvent} title="Add" />
    </View>
  );
};

const styles = StyleSheet.create({
  screen: {
    padding: 20,
  },
  input: {
    height: 40,
    borderWidth: 1,
    borderRadius: 5,
    padding: 10,
    backgroundColor: "white",
    marginBottom: 10,
  },
  text: {
    color: 'white';
  },
});

export default NewEventScreen;
