// components/Appbar.tsx
import * as React from "react";
import { Appbar } from "react-native-paper";
import { useRouter } from "expo-router";

const MyAppbar = () => {
  const router = useRouter(); // ✅ Must be within navigation context

  // Safety check to ensure router is available
  if (!router) {
    return null; // Fallback if router is undefined
  }

  return (
    <Appbar.Header  style={{
        height: 48, // 👈 Make header thinner
        backgroundColor: "transparent", // optional for clean look
        elevation: 0, // remove shadow on Android
      }}
      statusBarHeight={0} >
      <Appbar.BackAction
        onPress={() => {
          if (router.canGoBack()) {
            router.back(); // Only navigate back if possible
          }
        }}
      />
      {/* Optional content */}
      {/* <Appbar.Content title="Sign Up" />
      <Appbar.Action icon="calendar" onPress={() => {}} />
      <Appbar.Action icon="magnify" onPress={() => {}} /> */}
    </Appbar.Header>
  );
};

export default MyAppbar;