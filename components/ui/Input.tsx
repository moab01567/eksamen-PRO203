import React, { useState } from 'react';
import {
  View,
  TextInput,
  Text,
  StyleSheet,
  TextInputProps,
  Pressable,
  ViewStyle,
} from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useTheme } from '../../hooks/useTheme';
import { ThemeColors } from '../../constants/Colors';

export interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  onClearPress?: () => void;
  showClearButton?: boolean;
  containerStyle?: ViewStyle;
}

const createInputStyles = (
  theme: ThemeColors,
  isFocused: boolean,
  hasError: boolean,
) => {
  return StyleSheet.create({
    container: {
      width: '100%',
    },
    label: {
      fontSize: 14,
      fontWeight: '500',
      color: theme.foreground,
      marginBottom: 8,
    },
    inputWrapper: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: theme.inputBackground,
      borderWidth: 2,
      borderColor: hasError
        ? theme.destructive
        : isFocused
        ? theme.primary
        : theme.border,
      borderRadius: 12,
      paddingHorizontal: 12,
      minHeight: 44,
    },
    input: {
      flex: 1,
      fontSize: 14,
      color: theme.foreground,
      paddingVertical: 10,
    },
    iconContainer: {
      marginHorizontal: 4,
    },
    error: {
      fontSize: 12,
      color: theme.destructive,
      marginTop: 4,
    },
    clearButton: {
      padding: 4,
    },
  });
};

export const Input: React.FC<InputProps> = ({
  label,
  error,
  leftIcon,
  rightIcon,
  onClearPress,
  showClearButton = false,
  containerStyle,
  style,
  value,
  multiline = false,
  ...textInputProps
}) => {
  const { theme } = useTheme();
  const [isFocused, setIsFocused] = useState(false);

  const hasError = !!error;
  const styles = createInputStyles(theme, isFocused, hasError);

  const showClear = showClearButton && value && value.length > 0 && onClearPress;

  return (
    <View style={[styles.container, containerStyle]}>
      {label && <Text style={styles.label}>{label}</Text>}
      <View
        style={[
          styles.inputWrapper,
          multiline && { minHeight: 100, alignItems: 'flex-start' },
        ]}
      >
        {leftIcon && <View style={styles.iconContainer}>{leftIcon}</View>}
        <TextInput
          {...textInputProps}
          value={value}
          multiline={multiline}
          style={[
            styles.input,
            multiline && { textAlignVertical: 'top', paddingTop: 12 },
            style,
          ]}
          placeholderTextColor={theme.mutedForeground}
          onFocus={(e) => {
            setIsFocused(true);
            textInputProps.onFocus?.(e);
          }}
          onBlur={(e) => {
            setIsFocused(false);
            textInputProps.onBlur?.(e);
          }}
        />
        {showClear && (
          <Pressable
            onPress={onClearPress}
            style={styles.clearButton}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <Feather name="x" size={16} color={theme.mutedForeground} />
          </Pressable>
        )}
        {rightIcon && !showClear && (
          <View style={styles.iconContainer}>{rightIcon}</View>
        )}
      </View>
      {hasError && <Text style={styles.error}>{error}</Text>}
    </View>
  );
};
