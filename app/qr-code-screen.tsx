import { StyleSheet, Text, View } from "react-native";

const QrCode = () => {
  return (
    <View style={styles.screen}>
      <Text style={{ color: "white" }}> QR Coed</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  screen: {
    padding: 20,
  },
});

export default QrCode;
