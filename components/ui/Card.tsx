import React from 'react';
import { View, StyleSheet, ViewProps, ViewStyle, Platform } from 'react-native';
import { useTheme } from '../../hooks/useTheme';
import { ThemeColors } from '../../constants/Colors';

export interface CardProps extends ViewProps {
  children: React.ReactNode;
  elevated?: boolean;
}

export interface CardSubComponentProps extends ViewProps {
  children: React.ReactNode;
}

const createCardStyles = (theme: ThemeColors, elevated: boolean) => {
  const shadowStyle = elevated
    ? Platform.select({
        ios: {
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 4 },
          shadowOpacity: 0.1,
          shadowRadius: 6,
        },
        android: {
          elevation: 4,
        },
      })
    : {};

  return StyleSheet.create({
    card: {
      backgroundColor: theme.card,
      borderRadius: 16,
      borderWidth: 2,
      borderColor: theme.border,
      overflow: 'hidden',
      ...shadowStyle,
    },
    header: {
      padding: 24,
      backgroundColor: theme.secondary,
      borderBottomWidth: 2,
      borderBottomColor: theme.border,
    },
    content: {
      padding: 24,
    },
    footer: {
      padding: 24,
      borderTopWidth: 2,
      borderTopColor: theme.border,
    },
  });
};

export const Card: React.FC<CardProps> & {
  Header: React.FC<CardSubComponentProps>;
  Content: React.FC<CardSubComponentProps>;
  Footer: React.FC<CardSubComponentProps>;
} = ({ children, elevated = false, style, ...viewProps }) => {
  const { theme } = useTheme();
  const styles = createCardStyles(theme, elevated);

  return (
    <View {...viewProps} style={[styles.card, style]}>
      {children}
    </View>
  );
};

export const CardHeader: React.FC<CardSubComponentProps> = ({
  children,
  style,
  ...viewProps
}) => {
  const { theme } = useTheme();
  const styles = createCardStyles(theme, false);

  return (
    <View {...viewProps} style={[styles.header, style]}>
      {children}
    </View>
  );
};

export const CardContent: React.FC<CardSubComponentProps> = ({
  children,
  style,
  ...viewProps
}) => {
  const { theme } = useTheme();
  const styles = createCardStyles(theme, false);

  return (
    <View {...viewProps} style={[styles.content, style]}>
      {children}
    </View>
  );
};

export const CardFooter: React.FC<CardSubComponentProps> = ({
  children,
  style,
  ...viewProps
}) => {
  const { theme } = useTheme();
  const styles = createCardStyles(theme, false);

  return (
    <View {...viewProps} style={[styles.footer, style]}>
      {children}
    </View>
  );
};

// Attach sub-components to Card
Card.Header = CardHeader;
Card.Content = CardContent;
Card.Footer = CardFooter;
