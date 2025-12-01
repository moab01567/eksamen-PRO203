import { StyleSheet, Dimensions, Platform, ViewStyle } from 'react-native';
import { ThemeColors } from '../constants/Colors';

const SCREEN_WIDTH = Dimensions.get('window').width;
const MAX_WIDTH = Math.min(SCREEN_WIDTH - 32, 448); // max-w-md

export const createCommonStyles = (theme: ThemeColors) =>
  StyleSheet.create({
    // Containers
    screenContainer: {
      flex: 1,
      backgroundColor: theme.background,
    },

    contentWrapper: {
      width: '100%',
      maxWidth: MAX_WIDTH,
      alignSelf: 'center',
      paddingHorizontal: 16,
    },

    // Cards
    card: {
      backgroundColor: theme.card,
      borderRadius: 16,
      borderWidth: 2,
      borderColor: theme.border,
      overflow: 'hidden',
    },

    cardHeader: {
      padding: 24,
      backgroundColor: theme.secondary,
      borderBottomWidth: 2,
      borderBottomColor: theme.border,
    },

    cardContent: {
      padding: 24,
    },

    cardFooter: {
      padding: 24,
      borderTopWidth: 2,
      borderTopColor: theme.border,
    },

    // Typography
    h1: {
      fontSize: 24,
      fontWeight: '600',
      color: theme.foreground,
    },

    h2: {
      fontSize: 20,
      fontWeight: '600',
      color: theme.primary,
    },

    h3: {
      fontSize: 18,
      fontWeight: '600',
      color: theme.foreground,
    },

    body: {
      fontSize: 14,
      color: theme.foreground,
    },

    bodyLarge: {
      fontSize: 16,
      color: theme.foreground,
    },

    bodySmall: {
      fontSize: 12,
      color: theme.foreground,
    },

    label: {
      fontSize: 14,
      fontWeight: '500',
      color: theme.foreground,
      marginBottom: 8,
    },

    muted: {
      fontSize: 14,
      color: theme.mutedForeground,
    },

    mutedSmall: {
      fontSize: 12,
      color: theme.mutedForeground,
    },

    // Spacing utilities
    mb2: { marginBottom: 8 },
    mb3: { marginBottom: 12 },
    mb4: { marginBottom: 16 },
    mb6: { marginBottom: 24 },
    mb8: { marginBottom: 32 },

    mt2: { marginTop: 8 },
    mt3: { marginTop: 12 },
    mt4: { marginTop: 16 },
    mt6: { marginTop: 24 },

    gap2: { gap: 8 },
    gap3: { gap: 12 },
    gap4: { gap: 16 },
    gap6: { gap: 24 },

    // Layout utilities
    row: {
      flexDirection: 'row',
    },

    rowCenter: {
      flexDirection: 'row',
      alignItems: 'center',
    },

    rowBetween: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },

    center: {
      alignItems: 'center',
      justifyContent: 'center',
    },

    flex1: {
      flex: 1,
    },

    // Shadow utilities (platform-specific)
    shadowSm: {
      ...Platform.select({
        ios: {
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 1 },
          shadowOpacity: 0.05,
          shadowRadius: 2,
        },
        android: {
          elevation: 2,
        },
      }),
    } as ViewStyle,

    shadowMd: {
      ...Platform.select({
        ios: {
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 4 },
          shadowOpacity: 0.1,
          shadowRadius: 6,
        },
        android: {
          elevation: 4,
        },
      }),
    } as ViewStyle,

    shadowLg: {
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
    } as ViewStyle,

    // Border radius utilities
    roundedSm: { borderRadius: 8 },
    roundedMd: { borderRadius: 12 },
    roundedLg: { borderRadius: 16 },
    roundedXl: { borderRadius: 20 },
    rounded2xl: { borderRadius: 24 },

    // Common button-like pressable
    pressable: {
      borderRadius: 12,
      overflow: 'hidden',
    },
  });
