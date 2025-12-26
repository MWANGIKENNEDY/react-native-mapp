// app/(app)/_layout.tsx
import { Stack } from "expo-router";


export default function AppLayout() {
 
  // ✅ ALWAYS RENDER STACK - NEVER null!
  return (
    <Stack screenOptions={{ headerShown: false }}>
      {/* Your protected screens here */}
    </Stack>
  );
}