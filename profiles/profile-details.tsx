import { HeaderBackButton } from "@react-navigation/elements";
import { useNavigation, useRoute } from "@react-navigation/native";
import { useLayoutEffect } from "react";
import { StyleSheet, Text, View } from "react-native";

const ProfileDetailScreen = () => {
  const route = useRoute<any>();
  const navigation = useNavigation<any>();

  const profileId = route.params?.profileId;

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
      <Text style={styles.text}> Profile id: {profileId} </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  screen: {
    padding: 40,
    backgroundColor: '#05172a',
    flex: 1,
  },
  text: {
    color: "white",
    fontSize: 20,
  },
});

export default ProfileDetailScreen;
