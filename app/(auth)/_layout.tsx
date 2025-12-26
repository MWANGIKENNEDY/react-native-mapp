// app/(auth)/_layout.tsx
import { Stack } from "expo-router";

export default function AppLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: true,
        headerTitle: "", // 👈 hide the "index" text globally
        headerShadowVisible: false,

        headerTintColor: "#000", // black back arrow
        headerStyle: { backgroundColor: "transparent" },
      }}
    >
      <Stack.Screen
        name="index"
        options={{ headerShown: false }}
      />

      <Stack.Screen
        name="sign-in"
        options={{
          title: "", // 👈 ensure no title appears here
        }}
      />

      <Stack.Screen
        name="sign-up"
        options={{
          title: "", // or "" to hide it too
        }}
      />
    </Stack>
  );
}
