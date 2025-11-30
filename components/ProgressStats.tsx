import { View, Text } from 'react-native'
import React from 'react'
import useTheme from '@/hooks/use-theme'
import { createSettingsStyles } from '@/assets/styles/settings.styles';
import { useQuery } from 'convex/react';
import { api } from '@/convex/_generated/api';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

const ProgressStats = () => {
  const {colors} = useTheme();
  const styles = createSettingsStyles(colors);

  const todos = useQuery(api.todos.getTodos);
  const total_todos = todos ? todos.length : 0;
  const completed_todos = todos ? todos.filter((t) => t.isCompleted === true).length : 0;
  const active_todos = total_todos - completed_todos;

  return (
    <LinearGradient colors={colors.gradients.surface} style={styles.section}>
      <Text style={styles.sectionTitle}>Progress Stats</Text>
      
      <View style={styles.statsContainer}>
        <LinearGradient colors={
          colors.gradients.background} 
          style={[styles.statCard, { borderLeftColor: colors.primary }]}
        >
          <View style={styles.statIconContainer}>
            <LinearGradient
              colors={colors.gradients.primary} 
              style={styles.statIcon}
              >
              <Ionicons name='list' size={20} color={"#fff"}/>
            </LinearGradient>
          </View>

          <View>
            <Text style={styles.statNumber}>{total_todos}</Text>
            <Text style={styles.statLabel}>Total Todos</Text>
          </View>
        </LinearGradient>

         <LinearGradient colors={
          colors.gradients.background} 
          style={[styles.statCard, { borderLeftColor: colors.success }]}
        >
          <View style={styles.statIconContainer}>
            <LinearGradient
              colors={colors.gradients.success} 
              style={styles.statIcon}
              >
              <Ionicons name='checkmark-circle' size={20} color={"#fff"}/>
            </LinearGradient>
          </View>

          <View>
            <Text style={styles.statNumber}>{completed_todos}</Text>
            <Text style={styles.statLabel}>Completed Todos</Text>
          </View>
        </LinearGradient>

         <LinearGradient colors={
          colors.gradients.background} 
          style={[styles.statCard, { borderLeftColor: colors.warning }]}
        >
          <View style={styles.statIconContainer}>
            <LinearGradient
              colors={colors.gradients.warning} 
              style={styles.statIcon}
              >
              <Ionicons name='time' size={20} color={"#fff"}/>
            </LinearGradient>
          </View>

          <View>
            <Text style={styles.statNumber}>{active_todos}</Text>
            <Text style={styles.statLabel}>Actove Todos</Text>
          </View>
        </LinearGradient>
      </View>
    </LinearGradient>
  )
}

export default ProgressStats