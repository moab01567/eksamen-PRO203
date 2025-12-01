import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { Feather } from '@expo/vector-icons';
import { format } from 'date-fns';
import { nb } from 'date-fns/locale';
import { useTheme } from '../hooks/useTheme';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Select } from '../components/ui/Select';
import { Modal } from '../components/ui/Modal';
import { DateTimePicker } from '../components/ui/DateTimePicker';
import { TabBar } from '../components/shared/TabBar';
import { DarkModeToggle } from '../components/shared/DarkModeToggle';
import { Screen } from '../shared/types';
import { children } from '../shared/mockData';

interface RegistrationScreenProps {
  onNavigate: (screen: Screen) => void;
}

export default function RegistrationScreen({ onNavigate }: RegistrationScreenProps) {
  const { theme, isDark } = useTheme();
  const [selectedChild, setSelectedChild] = useState(children[0].id);
  const [showMessageModal, setShowMessageModal] = useState(false);
  const [showPickupModal, setShowPickupModal] = useState(false);
  const [message, setMessage] = useState('');
  const [pickupTime, setPickupTime] = useState(new Date());

  const currentChild = children.find((child) => child.id === selectedChild);

  // Mock status data
  const childStatus = {
    checkedIn: true,
    checkInTime: '08:30',
    checkedOut: false,
    checkOutTime: null,
    expectedPickup: '16:00',
    checkedInBy: 'Anna (ansatt)',
  };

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
    dateCard: {
      marginBottom: 24,
      backgroundColor: theme.secondary,
    },
    dateRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
    },
    dateLabel: {
      fontSize: 14,
      color: theme.mutedForeground,
      marginBottom: 4,
    },
    dateText: {
      fontSize: 16,
      fontWeight: '500',
      color: theme.foreground,
    },
    statusCard: {
      marginBottom: 24,
    },
    statusItem: {
      padding: 16,
      borderRadius: 12,
      borderWidth: 2,
      marginBottom: 12,
    },
    statusItemRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
    },
    statusIcon: {
      width: 32,
      height: 32,
      borderRadius: 8,
      alignItems: 'center',
      justifyContent: 'center',
    },
    statusText: {
      flex: 1,
    },
    statusTitle: {
      fontSize: 16,
      fontWeight: '500',
      color: theme.foreground,
    },
    statusSubtitle: {
      fontSize: 14,
      color: theme.mutedForeground,
      marginTop: 2,
    },
    pickupCard: {
      padding: 16,
      borderRadius: 12,
      borderWidth: 2,
      borderColor: theme.primary,
      backgroundColor: isDark ? theme.primary + '20' : theme.primary + '10',
    },
    pickupRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    pickupLeft: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
      flex: 1,
    },
    pickupTimeText: {
      fontSize: 20,
      fontWeight: '600',
      color: theme.foreground,
    },
    pickupLabel: {
      fontSize: 14,
      color: theme.primary,
    },
    actionButtons: {
      flexDirection: 'row',
      gap: 12,
      marginBottom: 24,
    },
    actionButton: {
      flex: 1,
    },
    infoBox: {
      flexDirection: 'row',
      gap: 12,
      padding: 16,
      borderRadius: 12,
      backgroundColor: isDark ? '#1e3a8a' : '#dbeafe',
      borderWidth: 2,
      borderColor: '#3b82f6',
    },
    infoText: {
      flex: 1,
      fontSize: 14,
      color: theme.foreground,
    },
    modalButtons: {
      flexDirection: 'row',
      gap: 12,
      marginTop: 16,
    },
    modalButton: {
      flex: 1,
    },
  });

  const handleNavigationChange = (value: string) => {
    if (value === 'absence') {
      onNavigate('registerAbsence');
    } else if (value === 'previous') {
      onNavigate('previousRegistrations');
    }
  };

  const handleSendMessage = () => {
    setShowMessageModal(false);
    setMessage('');
    // Alert or Toast would go here
  };

  const handleUpdatePickup = () => {
    setShowPickupModal(false);
    // Alert or Toast would go here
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
        <Text style={styles.title}>Dagens status</Text>

        {/* Navigation Dropdown */}
        <View style={styles.selectContainer}>
          <Select
            value="status"
            options={[
              { label: 'Dagens status', value: 'status' },
              { label: 'Meld fravær', value: 'absence' },
              { label: 'Historikk', value: 'previous' },
            ]}
            onValueChange={handleNavigationChange}
          />
        </View>

        {/* Date Display */}
        <Card style={styles.dateCard}>
          <Card.Content>
            <View style={styles.dateRow}>
              <Feather name="calendar" size={20} color={theme.primary} />
              <View>
                <Text style={styles.dateLabel}>I dag</Text>
                <Text style={styles.dateText}>
                  {format(new Date(), 'EEEE, d. MMMM yyyy', { locale: nb })}
                </Text>
              </View>
            </View>
          </Card.Content>
        </Card>

        {/* Child Selector */}
        <View style={styles.selectContainer}>
          <Select
            label="Velg barn"
            value={selectedChild}
            options={children.map((child) => ({
              label: child.name,
              value: child.id,
            }))}
            onValueChange={setSelectedChild}
          />
        </View>

        {/* Status Card */}
        <Card style={styles.statusCard}>
          <Card.Header>
            <Text style={{ fontSize: 16, fontWeight: '600', color: theme.primary }}>
              Status registrert av barnehagen
            </Text>
          </Card.Header>
          <Card.Content>
            {/* Check-in Status */}
            <View
              style={[
                styles.statusItem,
                {
                  backgroundColor: childStatus.checkedIn
                    ? isDark
                      ? '#064e3b'
                      : '#d1fae5'
                    : theme.muted,
                  borderColor: childStatus.checkedIn ? '#10b981' : theme.border,
                },
              ]}
            >
              <View style={styles.statusItemRow}>
                <View
                  style={[
                    styles.statusIcon,
                    {
                      backgroundColor: childStatus.checkedIn
                        ? '#10b981'
                        : theme.muted,
                    },
                  ]}
                >
                  <Feather name="check" size={20} color="#ffffff" />
                </View>
                <View style={styles.statusText}>
                  <Text style={styles.statusTitle}>
                    {childStatus.checkedIn ? 'Sjekket inn' : 'Ikke sjekket inn'}
                  </Text>
                  {childStatus.checkedIn && (
                    <Text style={styles.statusSubtitle}>
                      Kl. {childStatus.checkInTime} av {childStatus.checkedInBy}
                    </Text>
                  )}
                </View>
              </View>
            </View>

            {/* Check-out Status */}
            <View
              style={[
                styles.statusItem,
                {
                  backgroundColor: childStatus.checkedOut
                    ? isDark
                      ? '#1e3a8a'
                      : '#dbeafe'
                    : theme.muted,
                  borderColor: childStatus.checkedOut ? '#3b82f6' : theme.border,
                },
              ]}
            >
              <View style={styles.statusItemRow}>
                <View
                  style={[
                    styles.statusIcon,
                    {
                      backgroundColor: childStatus.checkedOut
                        ? '#3b82f6'
                        : theme.muted,
                    },
                  ]}
                >
                  <Feather
                    name={childStatus.checkedOut ? 'check' : 'x'}
                    size={20}
                    color={childStatus.checkedOut ? '#ffffff' : theme.mutedForeground}
                  />
                </View>
                <View style={styles.statusText}>
                  <Text style={styles.statusTitle}>
                    {childStatus.checkedOut ? 'Sjekket ut' : 'Ikke hentet ennå'}
                  </Text>
                  {childStatus.checkedOut && childStatus.checkOutTime && (
                    <Text style={styles.statusSubtitle}>
                      Kl. {childStatus.checkOutTime}
                    </Text>
                  )}
                </View>
              </View>
            </View>

            {/* Expected Pickup Time */}
            <View style={styles.pickupCard}>
              <View style={styles.pickupRow}>
                <View style={styles.pickupLeft}>
                  <View style={[styles.statusIcon, { backgroundColor: theme.primary }]}>
                    <Feather name="clock" size={20} color={theme.primaryForeground} />
                  </View>
                  <View>
                    <Text style={styles.pickupLabel}>Forventet henting</Text>
                    <Text style={styles.pickupTimeText}>
                      {childStatus.expectedPickup}
                    </Text>
                  </View>
                </View>
                <Button
                  variant="default"
                  size="sm"
                  onPress={() => setShowPickupModal(true)}
                >
                  Endre
                </Button>
              </View>
            </View>
          </Card.Content>
        </Card>

        {/* Action Buttons */}
        <View style={styles.actionButtons}>
          <Button
            variant="outline"
            onPress={() => setShowMessageModal(true)}
            style={styles.actionButton}
            leftIcon={<Feather name="message-square" size={20} />}
          >
            Send melding
          </Button>
          <Button
            variant="outline"
            onPress={() => onNavigate('registerAbsence')}
            style={styles.actionButton}
            leftIcon={<Feather name="alert-circle" size={20} />}
          >
            Meld fravær
          </Button>
        </View>

        {/* Info Box */}
        <View style={styles.infoBox}>
          <Feather name="info" size={20} color="#3b82f6" style={{ marginTop: 2 }} />
          <Text style={styles.infoText}>
            Status oppdateres automatisk når barnehageansatte registrerer inn/ut-sjekk.
            Du kan endre hente-tidspunkt og sende meldinger til barnehagen.
          </Text>
        </View>
      </ScrollView>

      {/* Message Modal */}
      <Modal
        visible={showMessageModal}
        onClose={() => setShowMessageModal(false)}
        title="Send melding"
      >
        <Input
          label="Melding til barnehagen"
          value={message}
          onChangeText={setMessage}
          multiline
          numberOfLines={4}
          placeholder="Skriv melding..."
        />
        <View style={styles.modalButtons}>
          <Button
            variant="outline"
            onPress={() => setShowMessageModal(false)}
            style={styles.modalButton}
          >
            Avbryt
          </Button>
          <Button onPress={handleSendMessage} style={styles.modalButton}>
            Send melding
          </Button>
        </View>
      </Modal>

      {/* Pickup Time Modal */}
      <Modal
        visible={showPickupModal}
        onClose={() => setShowPickupModal(false)}
        title="Endre hente-tidspunkt"
      >
        <DateTimePicker
          label="Nytt hente-tidspunkt"
          mode="time"
          value={pickupTime}
          onChange={setPickupTime}
        />
        <View style={styles.modalButtons}>
          <Button
            variant="outline"
            onPress={() => setShowPickupModal(false)}
            style={styles.modalButton}
          >
            Avbryt
          </Button>
          <Button onPress={handleUpdatePickup} style={styles.modalButton}>
            Oppdater
          </Button>
        </View>
      </Modal>

      {/* Tab Bar */}
      <TabBar activeTab="registration" onNavigate={onNavigate} />
    </SafeAreaView>
  );
}
