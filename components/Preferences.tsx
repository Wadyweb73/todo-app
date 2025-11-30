import { View, Text, Switch } from 'react-native'
import React, { useState } from 'react'
import useTheme from '@/hooks/use-theme';
import { createSettingsStyles } from '@/assets/styles/settings.styles';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

const Preferences = () => {
  const [isAutoSync, setIsAutoSync]                       = useState(true);
  const [isNotificationEnabled, setIsNotificationEnabled] = useState(true);
  const { colors, isDarkMode, toggleDarkMode }            = useTheme();

  const styles = createSettingsStyles( colors );

  return (
    <LinearGradient colors={colors.gradients.surface} style={styles.section}>
        <Text style={styles.sectionTitle}>Preferences</Text>

        <View style={styles.settingItem}>
          <View style={styles.settingLeft}>
            <LinearGradient colors={colors.gradients.primary} style={styles.settingIcon}>
              <Ionicons name='moon' size={18} color={"#fff"}/>
            </LinearGradient>
            <Text style={styles.settingText}>DarkMode</Text>
          </View>
          <Switch
            value={isDarkMode}
            onValueChange={toggleDarkMode}
            thumbColor={"red"}
          />
        </View>

        <View style={styles.settingItem}>
          <View style={styles.settingLeft}>
            <LinearGradient colors={colors.gradients.success} style={styles.settingIcon}>
              <Ionicons name='notifications' size={18} color={"#fff"}/>
            </LinearGradient>
            <Text style={styles.settingText}>AutoSync</Text>
          </View>
          <Switch
            value={isAutoSync}
            onValueChange={() => setIsAutoSync(!isAutoSync)}
            trackColor={{ false: colors.border, true: colors.success }}
            thumbColor={"red"}
          />
        </View>

        <View style={styles.settingItem}>
          <View style={styles.settingLeft}>
            <LinearGradient colors={colors.gradients.warning} style={styles.settingIcon}>
              <Ionicons name='notifications' size={18} color={"#fff"}/>
            </LinearGradient>
            <Text style={styles.settingText}>Notifications</Text>
          </View>
          <Switch
            value={isNotificationEnabled}
            onValueChange={() => setIsNotificationEnabled(!isNotificationEnabled)}
            thumbColor={"red"}
          />
        </View>
    </LinearGradient>
  )
}

export default Preferences