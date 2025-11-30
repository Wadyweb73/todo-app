import { Stack, Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { View } from "react-native";
import useTheme from "@/hooks/use-theme";

const TabLayout = () => {
  const { colors } = useTheme();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopWidth: 1,
          borderTopColor: colors.border
        },
        tabBarLabelStyle: {
          color: "white",
          fontSize: 10
        }
      }}
    >
      <Tabs.Screen 
        name="index"
        options={{
          title: "Todos",
          tabBarIcon: ({color, size}) => <Ionicons name="flash-outline" size={size} color={color} />,
        }}
      />
      <Tabs.Screen 
        name="settings"
        options={{
          title: "Settings",
          tabBarIcon: ({color, size}) => <Ionicons name="settings" size={size} color={color} />
        }}
      />
    </Tabs>
  )
}

export default TabLayout;
