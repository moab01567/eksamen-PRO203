import React, { useState } from 'react';
import { View, Text, Pressable, StyleSheet, Platform, ViewStyle } from 'react-native';
import DateTimePickerModal from '@react-native-community/datetimepicker';
import { Feather } from '@expo/vector-icons';
import { format } from 'date-fns';
import { nb } from 'date-fns/locale';
import { useTheme } from '../../hooks/useTheme';

export interface DateTimePickerProps {
  label?: string;
  mode?: 'date' | 'time';
  value: Date;
  onChange: (date: Date) => void;
  minimumDate?: Date;
  maximumDate?: Date;
  containerStyle?: ViewStyle;
}

export const DateTimePicker: React.FC<DateTimePickerProps> = ({
  label,
  mode = 'date',
  value,
  onChange,
  minimumDate,
  maximumDate,
  containerStyle,
}) => {
  const { theme } = useTheme();
  const [show, setShow] = useState(false);

  const styles = StyleSheet.create({
    container: {
      width: '100%',
    },
    label: {
      fontSize: 14,
      fontWeight: '500',
      color: theme.foreground,
      marginBottom: 8,
    },
    button: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      backgroundColor: theme.inputBackground,
      borderWidth: 2,
      borderColor: theme.border,
      borderRadius: 12,
      paddingHorizontal: 12,
      paddingVertical: 12,
      minHeight: 44,
    },
    text: {
      fontSize: 14,
      color: theme.foreground,
      flex: 1,
    },
  });

  const formatValue = () => {
    if (mode === 'date') {
      return format(value, 'dd. MMM yyyy', { locale: nb });
    } else {
      return format(value, 'HH:mm');
    }
  };

  const handleChange = (event: any, selectedDate?: Date) => {
    if (Platform.OS === 'android') {
      setShow(false);
    }
    if (selectedDate) {
      onChange(selectedDate);
      if (Platform.OS === 'ios') {
        setShow(false);
      }
    }
  };

  return (
    <View style={[styles.container, containerStyle]}>
      {label && <Text style={styles.label}>{label}</Text>}

      <Pressable style={styles.button} onPress={() => setShow(true)}>
        <Text style={styles.text}>{formatValue()}</Text>
        <Feather
          name={mode === 'date' ? 'calendar' : 'clock'}
          size={20}
          color={theme.mutedForeground}
        />
      </Pressable>

      {show && (
        <DateTimePickerModal
          value={value}
          mode={mode}
          display={Platform.OS === 'ios' ? 'spinner' : 'default'}
          onChange={handleChange}
          minimumDate={minimumDate}
          maximumDate={maximumDate}
        />
      )}
    </View>
  );
};
