import { createSettingsStyles } from "@/assets/styles/settings.styles";
import Preferences from "@/components/Preferences";
import ProgressStats from "@/components/ProgressStats";
import useTheme from "@/hooks/use-theme";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useState } from "react";
import {ScrollView, Text, View} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Settings() {
  const { colors }  = useTheme()

  const styles = createSettingsStyles( colors );

  return (
    <LinearGradient colors={colors.gradients.background} style={styles.container}>
        <SafeAreaView style={styles.safeArea}>
          <View style={styles.header}>
            <View style={styles.titleContainer}>
              <LinearGradient colors={colors.gradients.primary} style={styles.iconContainer}>
                <Ionicons name="settings" size={28} color={"#fff"}/>
              </LinearGradient>
              <Text style={styles.title}>Settings</Text>
            </View>
          </View>

          <ScrollView 
            style={styles.scrollView} 
            contentContainerStyle={styles.content}
            showsVerticalScrollIndicator={false}
          >
           <ProgressStats />
           <Preferences />
          </ScrollView>
        </SafeAreaView>
    </LinearGradient>
  )
}
