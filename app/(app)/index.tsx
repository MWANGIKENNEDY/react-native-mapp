import * as React from "react";
import { ScrollView, View } from "react-native";
import {
  Appbar,
  Card,
  Text,
  Surface,
  Avatar,
  useTheme,
  BottomNavigation,
  Button,
} from "react-native-paper";
import { useAuth } from "@/contexts/AuthContext";
import { useRouter } from "expo-router";

export default function HomePage() {
  const theme = useTheme();
  const { logout } = useAuth();
  const router = useRouter();
  const [index, setIndex] = React.useState(0);
  const [routes] = React.useState([
    { key: "home", title: "Home", focusedIcon: "home", unfocusedIcon: "home-outline" },
    { key: "analytics", title: "Analytics", focusedIcon: "chart-bar", unfocusedIcon: "chart-bar" },
    { key: "profile", title: "Profile", focusedIcon: "account", unfocusedIcon: "account-outline" },
  ]);

  const handleLogout = () => {
    logout();
    router.replace("/(auth)");
  };

  const renderScene = BottomNavigation.SceneMap({
    home: DashboardTab,
    analytics: AnalyticsTab,
    profile: ProfileTab,
  });

  function DashboardTab() {
    return (
      <View style={{ flex: 1, backgroundColor: theme.colors.background }}>
        {/* ✅ Top Appbar */}
        <Appbar.Header mode="center-aligned" elevated>
          <Appbar.Content title="Dashboard" titleStyle={{ fontWeight: "600" }} />
          <Avatar.Image size={36} source={{ uri: "https://i.pravatar.cc/100" }} />
        </Appbar.Header>

        {/* ✅ Dashboard Content */}
        <ScrollView
          contentContainerStyle={{
            padding: 16,
            gap: 16,
          }}
        >
          {/* Greeting */}
          <Text variant="headlineSmall" style={{ fontWeight: "bold" }}>
            Welcome back 👋
          </Text>
          <Text variant="bodyMedium" style={{ color: theme.colors.onSurfaceVariant }}>
            Here&apos;s an overview of your account today.
          </Text>

          {/* Summary Cards */}
          <View style={{ flexDirection: "row", justifyContent: "space-between", gap: 12 }}>
            <Surface
              style={{
                flex: 1,
                padding: 16,
                borderRadius: 12,
                elevation: 2,
                alignItems: "center",
              }}
            >
              <Text variant="titleMedium" style={{ fontWeight: "600" }}>
                $2,540
              </Text>
              <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
                Earnings
              </Text>
            </Surface>

            <Surface
              style={{
                flex: 1,
                padding: 16,
                borderRadius: 12,
                elevation: 2,
                alignItems: "center",
              }}
            >
              <Text variant="titleMedium" style={{ fontWeight: "600" }}>
                128
              </Text>
              <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
                Active Users
              </Text>
            </Surface>
          </View>

          {/* Cards Section */}
          <Card mode="elevated">
            <Card.Title
              title="Recent Activity"
              subtitle="Your latest interactions"
              left={(props) => <Avatar.Icon {...props} icon="history" />}
            />
            <Card.Content>
              <Text variant="bodyMedium">• Payment received from James</Text>
              <Text variant="bodyMedium">• 3 new users joined</Text>
              <Text variant="bodyMedium">• Server uptime 99.9%</Text>
            </Card.Content>
          </Card>

          <Card mode="elevated">
            <Card.Title
              title="Performance"
              subtitle="This month"
              left={(props) => <Avatar.Icon {...props} icon="chart-line" />}
            />
            <Card.Content>
              <Text variant="bodyMedium">Engagement up by 12%</Text>
              <Text variant="bodyMedium">Revenue increased by 8%</Text>
            </Card.Content>
          </Card>
        </ScrollView>
      </View>
    );
  }

  function AnalyticsTab() {
    return (
      <View
        style={{
          flex: 1,
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: theme.colors.background,
        }}
      >
        <Text variant="headlineSmall">📊 Analytics Coming Soon</Text>
      </View>
    );
  }

  function ProfileTab() {
    return (
      <View
        style={{
          flex: 1,
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: theme.colors.background,
        }}
      >
        <Avatar.Image size={80} source={{ uri: "https://i.pravatar.cc/150?img=12" }} />
        <Text variant="titleLarge" style={{ marginTop: 16, fontWeight: "600" }}>
          Kennedy Mwangi
        </Text>
        <Text variant="bodyMedium" style={{ color: theme.colors.onSurfaceVariant }}>
          Developer
        </Text>
        <Button 
          mode="outlined" 
          onPress={handleLogout}
          style={{ marginTop: 20 }}
          icon="logout"
        >
          Logout
        </Button>
      </View>
    );
  }

  return (
    <BottomNavigation
      navigationState={{ index, routes }}
      onIndexChange={setIndex}
      renderScene={renderScene}
      sceneAnimationEnabled
      barStyle={{ backgroundColor: theme.colors.elevation.level2 }}
    />
  );
}
