import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import { useTheme } from '../../hooks/useTheme';
import { Screen } from '../../shared/types';

interface TabBarProps {
  activeTab: 'registration' | 'myChild' | 'calendar';
  onNavigate: (screen: Screen) => void;
}

export const TabBar: React.FC<TabBarProps> = ({ activeTab, onNavigate }) => {
  const { theme } = useTheme();

  const tabs = [
    {
      id: 'registration' as const,
      label: 'Foreldre',
      icon: 'clipboard',
      iconSet: 'feather' as const,
    },
    {
      id: 'myChild' as const,
      label: 'Mitt barn',
      icon: 'baby-face',
      iconSet: 'material' as const,
    },
    {
      id: 'calendar' as const,
      label: 'Kalender',
      icon: 'calendar',
      iconSet: 'feather' as const,
    },
  ];

  const styles = StyleSheet.create({
    container: {
      flexDirection: 'row',
      backgroundColor: theme.card,
      borderTopWidth: 2,
      borderTopColor: theme.border,
      paddingBottom: 12,
      paddingTop: 12,
      height: 68,
    },
    tab: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      gap: 4,
    },
    activeIndicator: {
      position: 'absolute',
      top: -2,
      left: '25%',
      right: '25%',
      height: 3,
      backgroundColor: theme.primary,
      borderRadius: 2,
    },
    label: {
      fontSize: 12,
      color: theme.mutedForeground,
    },
    activeLabel: {
      fontSize: 12,
      color: theme.primary,
      fontWeight: '500',
    },
  });

  return (
    <View style={styles.container}>
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;

        return (
          <Pressable
            key={tab.id}
            style={styles.tab}
            onPress={() => onNavigate(tab.id)}
          >
            {isActive && <View style={styles.activeIndicator} />}
            {tab.iconSet === 'feather' ? (
              <Feather
                name={tab.icon as any}
                size={24}
                color={isActive ? theme.primary : theme.mutedForeground}
              />
            ) : (
              <MaterialCommunityIcons
                name={tab.icon as any}
                size={24}
                color={isActive ? theme.primary : theme.mutedForeground}
              />
            )}
            <Text style={isActive ? styles.activeLabel : styles.label}>
              {tab.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
};
