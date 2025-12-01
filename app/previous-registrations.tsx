import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { Feather } from '@expo/vector-icons';
import { useTheme } from '../hooks/useTheme';
import { Card } from '../components/ui/Card';
import { Select } from '../components/ui/Select';
import { TabBar } from '../components/shared/TabBar';
import { DarkModeToggle } from '../components/shared/DarkModeToggle';
import { Screen } from '../shared/types';
import { registrationHistory } from '../shared/mockData';

interface PreviousRegistrationsScreenProps {
  onNavigate: (screen: Screen) => void;
}

export default function PreviousRegistrationsScreen({
  onNavigate,
}: PreviousRegistrationsScreenProps) {
  const { theme, isDark } = useTheme();

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.card,
    },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: 16,
      paddingVertical: 12,
      borderBottomWidth: 2,
      borderBottomColor: theme.border,
    },
    headerTitle: {
      fontSize: 18,
      fontWeight: '600',
      color: theme.foreground,
    },
    content: {
      flex: 1,
      padding: 24,
    },
    title: {
      fontSize: 24,
      fontWeight: '700',
      color: theme.foreground,
      marginBottom: 24,
    },
    selectContainer: {
      marginBottom: 24,
    },
    infoBox: {
      flexDirection: 'row',
      gap: 12,
      padding: 16,
      borderRadius: 12,
      backgroundColor: isDark ? '#1e3a8a' : '#dbeafe',
      borderWidth: 2,
      borderColor: '#3b82f6',
      marginBottom: 24,
    },
    infoText: {
      flex: 1,
      fontSize: 14,
      color: theme.foreground,
    },
    list: {
      gap: 12,
    },
    registrationCard: {
      marginBottom: 12,
    },
    cardHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      marginBottom: 12,
    },
    dateRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
    },
    dateText: {
      fontSize: 14,
      fontWeight: '500',
      color: theme.foreground,
    },
    badge: {
      paddingHorizontal: 8,
      paddingVertical: 4,
      borderRadius: 8,
    },
    badgeText: {
      fontSize: 12,
      fontWeight: '600',
      color: '#ffffff',
    },
    completedBadge: {
      backgroundColor: '#10b981',
    },
    absenceBadge: {
      backgroundColor: '#f59e0b',
    },
    timeRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
      marginBottom: 4,
    },
    timeText: {
      fontSize: 14,
      color: theme.mutedForeground,
    },
    absenceRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
      marginBottom: 8,
    },
    absenceText: {
      fontSize: 14,
      color: isDark ? '#fbbf24' : '#d97706',
    },
  });

  const handleNavigationChange = (value: string) => {
    if (value === 'status') {
      onNavigate('registration');
    } else if (value === 'absence') {
      onNavigate('registerAbsence');
    }
    // If 'previous', stay on this screen
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar style={isDark ? 'light' : 'dark'} />

      {/* Header */}
      <View style={styles.header}>
        <View style={{ width: 40 }} />
        <Text style={styles.headerTitle}>Foreldre</Text>
        <DarkModeToggle />
      </View>

      {/* Content */}
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Historikk</Text>

        {/* Navigation Dropdown */}
        <View style={styles.selectContainer}>
          <Select
            value="previous"
            options={[
              { label: 'Dagens status', value: 'status' },
              { label: 'Meld fravær', value: 'absence' },
              { label: 'Historikk', value: 'previous' },
            ]}
            onValueChange={handleNavigationChange}
          />
        </View>

        {/* Info Box */}
        <View style={styles.infoBox}>
          <Feather
            name="info"
            size={20}
            color="#3b82f6"
            style={{ marginTop: 2 }}
          />
          <Text style={styles.infoText}>
            Oversikt over inn/ut-sjekk og fravær registrert av barnehagen og
            foreldre.
          </Text>
        </View>

        {/* Registrations List */}
        <View style={styles.list}>
          {registrationHistory.map((registration) => (
            <Card
              key={registration.id}
              style={[
                styles.registrationCard,
                registration.type === 'absence' && {
                  backgroundColor: isDark ? '#78350f' : '#fef3c7',
                  borderColor: isDark ? '#f59e0b80' : '#f59e0b80',
                },
              ]}
            >
              <Card.Content>
                <View style={styles.cardHeader}>
                  <View style={styles.dateRow}>
                    <Feather
                      name="calendar"
                      size={16}
                      color={theme.mutedForeground}
                    />
                    <Text style={styles.dateText}>{registration.date}</Text>
                  </View>
                  <View
                    style={[
                      styles.badge,
                      registration.type === 'completed'
                        ? styles.completedBadge
                        : styles.absenceBadge,
                    ]}
                  >
                    <Text style={styles.badgeText}>
                      {registration.type === 'completed' ? 'Fullført' : 'Fravær'}
                    </Text>
                  </View>
                </View>

                {registration.type === 'completed' ? (
                  <>
                    <View style={styles.timeRow}>
                      <Feather name="check" size={16} color="#10b981" />
                      <Text style={styles.timeText}>
                        Inn: {registration.checkIn}
                      </Text>
                    </View>
                    <View style={styles.timeRow}>
                      <Feather name="check" size={16} color="#3b82f6" />
                      <Text style={styles.timeText}>
                        Ut: {registration.checkOut}
                      </Text>
                    </View>
                  </>
                ) : (
                  <View style={styles.absenceRow}>
                    <Feather
                      name="x"
                      size={16}
                      color={isDark ? '#fbbf24' : '#d97706'}
                    />
                    <Text style={styles.absenceText}>
                      Fravær - {registration.reason}
                    </Text>
                  </View>
                )}
              </Card.Content>
            </Card>
          ))}
        </View>
      </ScrollView>

      {/* Tab Bar */}
      <TabBar activeTab="registration" onNavigate={onNavigate} />
    </SafeAreaView>
  );
}
