import { useNavigation } from "@react-navigation/native";
import { Button, StyleSheet, Text, View } from "react-native";
import { useThemeColor } from '@/hooks/use-theme-color';

const ProfileScreen = () => {
  const navigation = useNavigation<any>();
  const background = useThemeColor({}, 'background');
  const textColor = useThemeColor({}, 'text');

  return (
    <View style={[styles.container, { backgroundColor: background }] }>
      <Text style={[styles.text, { color: textColor }]}> Profile Screen </Text>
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
    backgroundColor: "#ffffff",
    padding: 20,
  },
  text: {
    color: "black",
    fontSize: 20,
    marginBottom: 20,
  },
});

export default ProfileScreen;
