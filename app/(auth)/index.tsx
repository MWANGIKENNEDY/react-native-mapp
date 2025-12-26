import React from "react";
import { View, Image, StyleSheet } from "react-native";
import { Text, Button, useTheme } from "react-native-paper";
import { useRouter } from "expo-router";

export default function Welcome() {
  const router = useRouter();
  const theme = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <Image
        source={{ uri: "https://picsum.photos/400/250" }}
        style={styles.image}
      />
      <Text style={[styles.title, { color: theme.colors.onBackground }]}>My Modern App</Text>
      <Button
        mode="contained"
        onPress={() => router.push("/sign-up")}
        style={styles.button}
      >
        Get Started
      </Button>
      <Button
        mode="text"
        onPress={() => router.push("/sign-in")}
        style={styles.textButton}
      >
        Login
      </Button>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },
  image: { width: 300, height: 180, borderRadius: 20, marginBottom: 24 },
  title: { fontSize: 28, fontWeight: "bold", marginBottom: 30 },
  button: { width: "100%", marginBottom: 10 },
  textButton: { marginTop: 10 },
});
