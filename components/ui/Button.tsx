import React from 'react';
import {
  Pressable,
  Text,
  StyleSheet,
  ActivityIndicator,
  PressableProps,
  ViewStyle,
  TextStyle,
  View,
} from 'react-native';
import { useTheme } from '../../hooks/useTheme';
import { ThemeColors } from '../../constants/Colors';

export type ButtonVariant = 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link';
export type ButtonSize = 'default' | 'sm' | 'lg' | 'icon';

export interface ButtonProps extends Omit<PressableProps, 'style'> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  children?: React.ReactNode;
  style?: ViewStyle;
  textStyle?: TextStyle;
}

const createButtonStyles = (
  theme: ThemeColors,
  variant: ButtonVariant,
  size: ButtonSize,
  pressed: boolean,
  disabled: boolean,
) => {
  // Base style
  const baseStyle: ViewStyle = {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
    borderWidth: 0,
  };

  // Size styles
  const sizeStyles: Record<ButtonSize, ViewStyle & { gap: number }> = {
    default: { height: 44, paddingHorizontal: 16, paddingVertical: 8, gap: 8 },
    sm: { height: 36, paddingHorizontal: 12, paddingVertical: 6, gap: 6 },
    lg: { height: 52, paddingHorizontal: 24, paddingVertical: 12, gap: 10 },
    icon: { width: 44, height: 44, paddingHorizontal: 0, paddingVertical: 0, gap: 0 },
  };

  // Variant styles
  const variantStyles: Record<ButtonVariant, ViewStyle> = {
    default: {
      backgroundColor: pressed ? `${theme.primary}E6` : theme.primary,
    },
    destructive: {
      backgroundColor: pressed ? `${theme.destructive}E6` : theme.destructive,
    },
    outline: {
      backgroundColor: pressed ? theme.accent : theme.background,
      borderWidth: 2,
      borderColor: theme.border,
    },
    secondary: {
      backgroundColor: pressed ? `${theme.secondary}CC` : theme.secondary,
    },
    ghost: {
      backgroundColor: pressed ? theme.accent : 'transparent',
    },
    link: {
      backgroundColor: 'transparent',
    },
  };

  // Disabled style
  const disabledStyle: ViewStyle = {
    opacity: 0.5,
  };

  return {
    ...baseStyle,
    ...sizeStyles[size],
    ...variantStyles[variant],
    ...(disabled && disabledStyle),
  };
};

const createTextStyles = (
  theme: ThemeColors,
  variant: ButtonVariant,
  size: ButtonSize,
): TextStyle => {
  // Base text style
  const baseTextStyle: TextStyle = {
    fontWeight: '500',
  };

  // Size text styles
  const sizeTextStyles: Record<ButtonSize, TextStyle> = {
    default: { fontSize: 14 },
    sm: { fontSize: 13 },
    lg: { fontSize: 16 },
    icon: { fontSize: 14 },
  };

  // Variant text styles
  const variantTextStyles: Record<ButtonVariant, TextStyle> = {
    default: { color: theme.primaryForeground },
    destructive: { color: theme.destructiveForeground },
    outline: { color: theme.foreground },
    secondary: { color: theme.secondaryForeground },
    ghost: { color: theme.foreground },
    link: { color: theme.primary, textDecorationLine: 'underline' },
  };

  return {
    ...baseTextStyle,
    ...sizeTextStyles[size],
    ...variantTextStyles[variant],
  };
};

export const Button: React.FC<ButtonProps> = ({
  variant = 'default',
  size = 'default',
  loading = false,
  icon,
  iconPosition = 'left',
  children,
  disabled,
  style,
  textStyle: customTextStyle,
  ...pressableProps
}) => {
  const { theme } = useTheme();

  return (
    <Pressable
      {...pressableProps}
      disabled={disabled || loading}
      style={({ pressed }) => [
        createButtonStyles(theme, variant, size, pressed, disabled || loading),
        style,
      ]}
    >
      {({ pressed }) => {
        const textStyles = createTextStyles(theme, variant, size);
        const showLoader = loading;
        const showIcon = !loading && icon;
        const gap = size === 'sm' ? 6 : size === 'lg' ? 10 : 8;

        return (
          <View style={{ flexDirection: 'row', alignItems: 'center', gap }}>
            {showLoader && (
              <ActivityIndicator
                size="small"
                color={
                  variant === 'default' || variant === 'destructive'
                    ? theme.primaryForeground
                    : theme.foreground
                }
              />
            )}
            {showIcon && iconPosition === 'left' && icon}
            {children && typeof children === 'string' ? (
              <Text style={[textStyles, customTextStyle]}>{children}</Text>
            ) : (
              children
            )}
            {showIcon && iconPosition === 'right' && icon}
          </View>
        );
      }}
    </Pressable>
  );
};
