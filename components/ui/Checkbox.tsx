import React from 'react';
import { Pressable, View, Text, StyleSheet, ViewStyle } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useTheme } from '../../hooks/useTheme';
import { ThemeColors } from '../../constants/Colors';

export interface CheckboxProps {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  label?: string;
  disabled?: boolean;
  containerStyle?: ViewStyle;
}

const createCheckboxStyles = (
  theme: ThemeColors,
  checked: boolean,
  disabled: boolean,
) => {
  return StyleSheet.create({
    container: {
      flexDirection: 'row',
      alignItems: 'center',
      opacity: disabled ? 0.5 : 1,
    },
    checkbox: {
      width: 24,
      height: 24,
      borderRadius: 6,
      borderWidth: 2,
      borderColor: checked ? theme.primary : theme.border,
      backgroundColor: checked ? theme.primary : 'transparent',
      alignItems: 'center',
      justifyContent: 'center',
    },
    label: {
      marginLeft: 12,
      fontSize: 14,
      color: theme.foreground,
    },
  });
};

export const Checkbox: React.FC<CheckboxProps> = ({
  checked,
  onCheckedChange,
  label,
  disabled = false,
  containerStyle,
}) => {
  const { theme } = useTheme();
  const styles = createCheckboxStyles(theme, checked, disabled);

  return (
    <Pressable
      onPress={() => !disabled && onCheckedChange(!checked)}
      disabled={disabled}
      style={[styles.container, containerStyle]}
      hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
    >
      <View style={styles.checkbox}>
        {checked && (
          <Feather name="check" size={16} color={theme.primaryForeground} />
        )}
      </View>
      {label && <Text style={styles.label}>{label}</Text>}
    </Pressable>
  );
};
