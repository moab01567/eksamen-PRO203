import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Pressable,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import { useTheme } from '../hooks/useTheme';
import { createCommonStyles } from '../styles/commonStyles';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { DarkModeToggle } from '../components/shared/DarkModeToggle';
import { TabBar } from '../components/shared/TabBar';
import { ImageWithFallback } from '../components/ui/ImageWithFallback';
import { children } from '../shared/mockData';
import { Screen } from '../shared/types';

interface MyChildScreenProps {
  onNavigate: (screen: Screen) => void;
}

export default function MyChildScreen({ onNavigate }: MyChildScreenProps) {
  const { theme, isDark } = useTheme();
  const commonStyles = createCommonStyles(theme);

  const [currentChildIndex, setCurrentChildIndex] = useState(0);
  const currentChild = children[currentChildIndex];

  const nextChild = () => {
    setCurrentChildIndex((prev) => (prev + 1) % children.length);
  };

  const prevChild = () => {
    setCurrentChildIndex(
      (prev) => (prev - 1 + children.length) % children.length
    );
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
    headerButtons: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
    },
    iconButton: {
      padding: 8,
      borderRadius: 12,
    },
    content: {
      flex: 1,
      padding: 24,
    },
    childSelector: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 16,
      marginBottom: 24,
    },
    navButton: {
      padding: 8,
      borderRadius: 12,
      borderWidth: 2,
      borderColor: theme.border,
      backgroundColor: theme.card,
    },
    childImageContainer: {
      flex: 1,
      alignItems: 'center',
    },
    imageWrapper: {
      width: 112,
      height: 112,
      borderRadius: 24,
      backgroundColor: theme.secondary,
      borderWidth: 4,
      borderColor: theme.primary,
      overflow: 'hidden',
      ...Platform.select({
        ios: {
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 10 },
          shadowOpacity: 0.1,
          shadowRadius: 20,
        },
        android: {
          elevation: 10,
        },
      }),
    },
    image: {
      width: '100%',
      height: '100%',
    },
    nameBadge: {
      marginTop: -8,
      paddingHorizontal: 12,
      paddingVertical: 6,
      borderRadius: 20,
      backgroundColor: theme.primary,
      ...Platform.select({
        ios: {
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 4 },
          shadowOpacity: 0.1,
          shadowRadius: 10,
        },
        android: {
          elevation: 4,
        },
      }),
    },
    nameText: {
      fontSize: 14,
      color: theme.primaryForeground,
      fontWeight: '500',
    },
    statusQuote: {
      padding: 16,
      borderRadius: 16,
      backgroundColor: theme.secondary,
      borderWidth: 2,
      borderColor: theme.border,
      marginBottom: 24,
    },
    statusText: {
      fontStyle: 'italic',
      textAlign: 'center',
      color: theme.foreground,
    },
    overviewCard: {
      marginBottom: 24,
    },
    infoItem: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      gap: 16,
      padding: 16,
      borderRadius: 12,
      backgroundColor: theme.secondary,
      borderWidth: 2,
      borderColor: theme.border,
      marginBottom: 16,
    },
    pickupItem: {
      backgroundColor: `${theme.primary}1A`,
      borderColor: theme.primary,
    },
    iconBox: {
      width: 48,
      height: 48,
      borderRadius: 12,
      backgroundColor: theme.primary,
      alignItems: 'center',
      justifyContent: 'center',
    },
    infoContent: {
      flex: 1,
    },
    infoLabel: {
      fontSize: 13,
      color: theme.mutedForeground,
      marginBottom: 2,
    },
    infoValue: {
      fontSize: 15,
      fontWeight: '500',
      color: theme.foreground,
    },
    infoValueLarge: {
      fontSize: 18,
      fontWeight: '600',
      color: theme.foreground,
    },
    infoNote: {
      fontSize: 13,
      color: theme.mutedForeground,
      marginTop: 2,
    },
    pickupLabel: {
      color: theme.primary,
    },
  });

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar style={isDark ? 'light' : 'dark'} />

      {/* Header */}
      <View style={styles.header}>
        <Pressable style={styles.iconButton}>
          <Feather name="user" size={20} color={theme.foreground} />
        </Pressable>
        <Text style={styles.headerTitle}>Mitt barn</Text>
        <View style={styles.headerButtons}>
          <DarkModeToggle />
          <Pressable style={styles.iconButton}>
            <Feather name="menu" size={20} color={theme.foreground} />
          </Pressable>
        </View>
      </View>

      {/* Content */}
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Child Selector */}
        <View style={styles.childSelector}>
          <Pressable
            style={styles.navButton}
            onPress={prevChild}
            disabled={children.length <= 1}
          >
            <Feather name="chevron-left" size={24} color={theme.foreground} />
          </Pressable>

          <View style={styles.childImageContainer}>
            <View style={styles.imageWrapper}>
              <ImageWithFallback
                source={{ uri: currentChild.image }}
                style={styles.image}
                contentFit="cover"
              />
            </View>
            <View style={styles.nameBadge}>
              <Text style={styles.nameText}>{currentChild.name}</Text>
            </View>
          </View>

          <Pressable
            style={styles.navButton}
            onPress={nextChild}
            disabled={children.length <= 1}
          >
            <Feather name="chevron-right" size={24} color={theme.foreground} />
          </Pressable>
        </View>

        {/* Status Quote */}
        <View style={styles.statusQuote}>
          <Text style={styles.statusText}>"{currentChild.status}"</Text>
        </View>

        {/* Overview Card */}
        <Card elevated style={styles.overviewCard}>
          <Card.Header>
            <Text style={commonStyles.h2}>Oversikt</Text>
          </Card.Header>

          <Card.Content>
            {/* Last Meal */}
            <View style={styles.infoItem}>
              <View style={styles.iconBox}>
                <MaterialCommunityIcons
                  name="silverware-fork-knife"
                  size={20}
                  color={theme.primaryForeground}
                />
              </View>
              <View style={styles.infoContent}>
                <Text style={styles.infoLabel}>Siste måltid</Text>
                <Text style={styles.infoValue}>
                  {currentChild.lastMeal.time}
                </Text>
                <Text style={styles.infoNote}>
                  {currentChild.lastMeal.note}
                </Text>
              </View>
            </View>

            {/* Last Nap */}
            <View style={styles.infoItem}>
              <View style={styles.iconBox}>
                <Feather name="moon" size={20} color={theme.primaryForeground} />
              </View>
              <View style={styles.infoContent}>
                <Text style={styles.infoLabel}>Siste søvn</Text>
                <Text style={styles.infoValue}>
                  {currentChild.lastNap.time}
                </Text>
                <Text style={styles.infoNote}>
                  {currentChild.lastNap.location}
                </Text>
              </View>
            </View>

            {/* Pickup Time */}
            <View style={[styles.infoItem, styles.pickupItem]}>
              <View style={styles.iconBox}>
                <Feather name="clock" size={20} color={theme.primaryForeground} />
              </View>
              <View style={styles.infoContent}>
                <Text style={[styles.infoLabel, styles.pickupLabel]}>
                  Hente tidspunkt
                </Text>
                <Text style={styles.infoValueLarge}>
                  {currentChild.pickupTime.time}
                </Text>
                <Text style={styles.infoNote}>
                  Om {currentChild.pickupTime.remaining}
                </Text>
              </View>
            </View>
          </Card.Content>

          <Card.Footer>
            <Button
              variant="default"
              size="lg"
              icon={<Feather name="plus" size={20} color={theme.primaryForeground} />}
              iconPosition="left"
            >
              Legg til
            </Button>
          </Card.Footer>
        </Card>
      </ScrollView>

      {/* Tab Bar */}
      <TabBar activeTab="myChild" onNavigate={onNavigate} />
    </SafeAreaView>
  );
}
