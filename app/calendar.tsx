import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import { useTheme } from '../hooks/useTheme';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Modal } from '../components/ui/Modal';
import { CalendarGrid } from '../components/ui/CalendarGrid';
import { TabBar } from '../components/shared/TabBar';
import { DarkModeToggle } from '../components/shared/DarkModeToggle';
import { Screen } from '../shared/types';
import { calendarEvents } from '../shared/mockData';

interface CalendarScreenProps {
  onNavigate: (screen: Screen) => void;
}

export default function CalendarScreen({ onNavigate }: CalendarScreenProps) {
  const { theme, isDark } = useTheme();
  const [showSyncModal, setShowSyncModal] = useState(false);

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
    topRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: 24,
    },
    title: {
      fontSize: 24,
      fontWeight: '700',
      color: theme.foreground,
    },
    syncButton: {
      width: 44,
      height: 44,
      borderRadius: 12,
      backgroundColor: theme.secondary,
      alignItems: 'center',
      justifyContent: 'center',
    },
    monthRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: 16,
    },
    monthText: {
      fontSize: 20,
      fontWeight: '600',
      color: theme.foreground,
    },
    weekText: {
      fontSize: 14,
      color: theme.mutedForeground,
    },
    calendarCard: {
      marginBottom: 24,
    },
    legendGrid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 12,
    },
    legendItem: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
      flex: 1,
      minWidth: '45%',
      paddingVertical: 8,
      paddingHorizontal: 12,
      backgroundColor: theme.card,
      borderRadius: 8,
      borderWidth: 2,
      borderColor: theme.border,
    },
    legendIconContainer: {
      width: 32,
      height: 32,
      borderRadius: 8,
      alignItems: 'center',
      justifyContent: 'center',
    },
    legendText: {
      fontSize: 14,
      color: theme.foreground,
    },
    modalIcon: {
      width: 64,
      height: 64,
      borderRadius: 16,
      backgroundColor: theme.primary,
      alignItems: 'center',
      justifyContent: 'center',
      alignSelf: 'center',
      marginBottom: 16,
    },
    modalTitle: {
      fontSize: 20,
      fontWeight: '600',
      color: theme.foreground,
      textAlign: 'center',
      marginBottom: 8,
    },
    modalDescription: {
      fontSize: 14,
      color: theme.mutedForeground,
      textAlign: 'center',
      marginBottom: 24,
    },
    modalButtons: {
      flexDirection: 'row',
      gap: 12,
    },
    modalButton: {
      flex: 1,
    },
  });

  const legendItems = [
    {
      icon: 'cake-variant' as const,
      color: '#ec4899',
      bgColor: isDark ? '#831843' : '#fce7f3',
      label: 'Bursdag',
      type: 'material' as const,
    },
    {
      icon: 'truck' as const,
      color: '#3b82f6',
      bgColor: isDark ? '#1e3a8a' : '#dbeafe',
      label: 'Tur',
      type: 'feather' as const,
    },
    {
      icon: 'star' as const,
      color: '#f59e0b',
      bgColor: isDark ? '#78350f' : '#fef3c7',
      label: 'Arrangement',
      type: 'feather' as const,
    },
    {
      icon: 'silverware-fork-knife' as const,
      color: '#10b981',
      bgColor: isDark ? '#065f46' : '#d1fae5',
      label: 'Lunsj',
      type: 'material' as const,
    },
  ];

  const handleSync = () => {
    setShowSyncModal(false);
    // Alert or Toast would go here
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar style={isDark ? 'light' : 'dark'} />

      {/* Header */}
      <View style={styles.header}>
        <View style={{ width: 40 }} />
        <Text style={styles.headerTitle}>Kalender</Text>
        <DarkModeToggle />
      </View>

      {/* Content */}
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Top Row */}
        <View style={styles.topRow}>
          <Text style={styles.title}>Kalender</Text>
          <Pressable
            style={styles.syncButton}
            onPress={() => setShowSyncModal(true)}
          >
            <Feather name="refresh-cw" size={20} color={theme.primary} />
          </Pressable>
        </View>

        {/* Month/Year */}
        <View style={styles.monthRow}>
          <Text style={styles.monthText}>November 2025</Text>
          <Text style={styles.weekText}>Uke 48</Text>
        </View>

        {/* Calendar Grid */}
        <Card style={styles.calendarCard}>
          <Card.Content>
            <CalendarGrid events={calendarEvents} month={10} year={2025} />
          </Card.Content>
        </Card>

        {/* Legend */}
        <Card>
          <Card.Header>
            <Text style={{ fontSize: 16, fontWeight: '600', color: theme.foreground }}>
              Hendelser
            </Text>
          </Card.Header>
          <Card.Content>
            <View style={styles.legendGrid}>
              {legendItems.map((item, index) => (
                <View key={index} style={styles.legendItem}>
                  <View
                    style={[
                      styles.legendIconContainer,
                      { backgroundColor: item.bgColor },
                    ]}
                  >
                    {item.type === 'material' ? (
                      <MaterialCommunityIcons
                        name={item.icon}
                        size={16}
                        color={item.color}
                      />
                    ) : (
                      <Feather name={item.icon} size={16} color={item.color} />
                    )}
                  </View>
                  <Text style={styles.legendText}>{item.label}</Text>
                </View>
              ))}
            </View>
          </Card.Content>
        </Card>
      </ScrollView>

      {/* Sync Modal */}
      <Modal
        visible={showSyncModal}
        onClose={() => setShowSyncModal(false)}
        title=""
        showCloseButton={false}
      >
        <View style={styles.modalIcon}>
          <Feather name="calendar" size={32} color={theme.primaryForeground} />
        </View>
        <Text style={styles.modalTitle}>Synkroniser kalender?</Text>
        <Text style={styles.modalDescription}>
          Dette vil synkronisere alle barnehage-hendelser til enhetens kalender.
        </Text>
        <View style={styles.modalButtons}>
          <Button
            variant="outline"
            onPress={() => setShowSyncModal(false)}
            style={styles.modalButton}
          >
            Avbryt
          </Button>
          <Button onPress={handleSync} style={styles.modalButton}>
            Synkroniser
          </Button>
        </View>
      </Modal>

      {/* Tab Bar */}
      <TabBar activeTab="calendar" onNavigate={onNavigate} />
    </SafeAreaView>
  );
}
