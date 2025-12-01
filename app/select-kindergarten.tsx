import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  FlatList,
  Pressable,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { Feather } from '@expo/vector-icons';
import { useTheme } from '../hooks/useTheme';
import { createCommonStyles } from '../styles/commonStyles';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { DarkModeToggle } from '../components/shared/DarkModeToggle';
import { kindergartens } from '../shared/mockData';

interface SelectKindergartenScreenProps {
  userName: string;
  onConfirm: (kindergartens: string[]) => void;
}

export default function SelectKindergartenScreen({
  userName,
  onConfirm,
}: SelectKindergartenScreenProps) {
  const { theme, isDark } = useTheme();
  const commonStyles = createCommonStyles(theme);

  const [searchQuery, setSearchQuery] = useState('');
  const [selected, setSelected] = useState<string[]>([]);

  const filteredKindergartens = kindergartens.filter((k) =>
    k.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const toggleSelection = (kindergartenName: string) => {
    setSelected((prev) =>
      prev.includes(kindergartenName)
        ? prev.filter((k) => k !== kindergartenName)
        : [...prev, kindergartenName]
    );
  };

  const removeSelected = (kindergartenName: string) => {
    setSelected((prev) => prev.filter((k) => k !== kindergartenName));
  };

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.card,
    },
    header: {
      paddingHorizontal: 24,
      paddingVertical: 16,
      gap: 16,
    },
    headerTop: {
      alignItems: 'flex-end',
    },
    greeting: {
      fontSize: 24,
      fontWeight: '600',
      color: theme.foreground,
    },
    subtitle: {
      fontSize: 14,
      color: theme.mutedForeground,
      marginTop: 4,
    },
    content: {
      flex: 1,
      paddingHorizontal: 24,
      paddingBottom: 24,
    },
    searchContainer: {
      marginBottom: 24,
    },
    kindergartenCard: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: 16,
      borderRadius: 12,
      borderWidth: 2,
      marginBottom: 12,
    },
    kindergartenInfo: {
      flex: 1,
    },
    kindergartenName: {
      fontSize: 15,
      fontWeight: '500',
      color: theme.foreground,
    },
    kindergartenAddress: {
      fontSize: 13,
      color: theme.mutedForeground,
      marginTop: 2,
    },
    checkboxBox: {
      width: 24,
      height: 24,
      borderRadius: 8,
      borderWidth: 2,
      alignItems: 'center',
      justifyContent: 'center',
      marginLeft: 12,
    },
    selectedSection: {
      marginTop: 24,
    },
    selectedHeader: {
      fontSize: 14,
      color: theme.mutedForeground,
      marginBottom: 12,
    },
    selectedCard: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: 12,
      borderRadius: 12,
      backgroundColor: theme.secondary,
      borderWidth: 2,
      borderColor: `${theme.primary}33`,
      marginBottom: 8,
    },
    selectedLeft: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
      flex: 1,
    },
    selectedText: {
      fontSize: 14,
      color: theme.foreground,
    },
    removeButton: {
      padding: 6,
      borderRadius: 8,
    },
    footer: {
      paddingHorizontal: 24,
      paddingVertical: 16,
      backgroundColor: theme.card,
      borderTopWidth: 2,
      borderTopColor: theme.border,
    },
  });

  const renderKindergartenItem = ({ item }: { item: typeof kindergartens[0] }) => {
    const isSelected = selected.includes(item.name);

    return (
      <Pressable
        onPress={() => toggleSelection(item.name)}
        style={[
          styles.kindergartenCard,
          {
            borderColor: isSelected ? theme.primary : theme.border,
            backgroundColor: isSelected ? theme.secondary : theme.card,
          },
        ]}
      >
        <View style={styles.kindergartenInfo}>
          <Text style={styles.kindergartenName}>{item.name}</Text>
          <Text style={styles.kindergartenAddress}>{item.address}</Text>
        </View>
        <View
          style={[
            styles.checkboxBox,
            {
              borderColor: isSelected ? theme.primary : theme.border,
              backgroundColor: isSelected ? theme.primary : 'transparent',
            },
          ]}
        >
          {isSelected && (
            <Feather name="check" size={16} color={theme.primaryForeground} />
          )}
        </View>
      </Pressable>
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <StatusBar style={isDark ? 'light' : 'dark'} />

      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <DarkModeToggle />
        </View>
        <View>
          <Text style={styles.greeting}>Hei, {userName}!</Text>
          <Text style={styles.subtitle}>Velg barnehage</Text>
        </View>
      </View>

      {/* Content */}
      <View style={styles.content}>
        {/* Search */}
        <View style={styles.searchContainer}>
          <Input
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholder="Søk barnehage..."
            leftIcon={
              <Feather name="search" size={20} color={theme.mutedForeground} />
            }
            showClearButton
            onClearPress={() => setSearchQuery('')}
          />
        </View>

        <ScrollView showsVerticalScrollIndicator={false}>
          {/* Kindergarten List */}
          <FlatList
            data={filteredKindergartens}
            renderItem={renderKindergartenItem}
            keyExtractor={(item) => item.id}
            scrollEnabled={false}
          />

          {/* Selected Section */}
          {selected.length > 0 && (
            <View style={styles.selectedSection}>
              <Text style={styles.selectedHeader}>
                Valgte barnehager ({selected.length})
              </Text>
              {selected.map((kindergartenName) => (
                <View key={kindergartenName} style={styles.selectedCard}>
                  <View style={styles.selectedLeft}>
                    <Feather name="check" size={16} color={theme.primary} />
                    <Text style={styles.selectedText}>{kindergartenName}</Text>
                  </View>
                  <Pressable
                    onPress={() => removeSelected(kindergartenName)}
                    style={styles.removeButton}
                    hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                  >
                    <Feather name="x" size={16} color={theme.foreground} />
                  </Pressable>
                </View>
              ))}
            </View>
          )}
        </ScrollView>
      </View>

      {/* Footer */}
      <View style={styles.footer}>
        <Button
          variant="default"
          size="lg"
          disabled={selected.length === 0}
          onPress={() => onConfirm(selected)}
        >
          Bekreft valg
        </Button>
      </View>
    </SafeAreaView>
  );
}
