import React, { useState } from 'react';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  Modal as RNModal,
  FlatList,
  ViewStyle,
} from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useTheme } from '../../hooks/useTheme';
import { ThemeColors } from '../../constants/Colors';

export interface SelectOption {
  label: string;
  value: string;
}

export interface SelectProps {
  label?: string;
  placeholder?: string;
  value?: string;
  options: SelectOption[];
  onValueChange: (value: string) => void;
  containerStyle?: ViewStyle;
}

const createSelectStyles = (theme: ThemeColors, isFocused: boolean) => {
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
    selectButton: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      backgroundColor: theme.inputBackground,
      borderWidth: 2,
      borderColor: isFocused ? theme.primary : theme.border,
      borderRadius: 12,
      paddingHorizontal: 12,
      paddingVertical: 12,
      minHeight: 44,
    },
    selectText: {
      fontSize: 14,
      color: theme.foreground,
      flex: 1,
    },
    placeholder: {
      fontSize: 14,
      color: theme.mutedForeground,
    },
    modalOverlay: {
      flex: 1,
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
      justifyContent: 'flex-end',
    },
    modalContent: {
      backgroundColor: theme.card,
      borderTopLeftRadius: 20,
      borderTopRightRadius: 20,
      maxHeight: '60%',
      paddingBottom: 20,
    },
    modalHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: 16,
      borderBottomWidth: 2,
      borderBottomColor: theme.border,
    },
    modalTitle: {
      fontSize: 16,
      fontWeight: '600',
      color: theme.foreground,
    },
    optionItem: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: 20,
      paddingVertical: 16,
      borderBottomWidth: 1,
      borderBottomColor: theme.border,
    },
    optionText: {
      fontSize: 15,
      color: theme.foreground,
    },
    selectedOption: {
      backgroundColor: theme.secondary,
    },
  });
};

export const Select: React.FC<SelectProps> = ({
  label,
  placeholder = 'Velg...',
  value,
  options,
  onValueChange,
  containerStyle,
}) => {
  const { theme } = useTheme();
  const [modalVisible, setModalVisible] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  const styles = createSelectStyles(theme, isFocused);

  const selectedOption = options.find((opt) => opt.value === value);
  const displayText = selectedOption?.label || placeholder;

  const handleSelect = (optionValue: string) => {
    onValueChange(optionValue);
    setModalVisible(false);
    setIsFocused(false);
  };

  return (
    <View style={[styles.container, containerStyle]}>
      {label && <Text style={styles.label}>{label}</Text>}

      <Pressable
        style={styles.selectButton}
        onPress={() => {
          setModalVisible(true);
          setIsFocused(true);
        }}
      >
        <Text
          style={selectedOption ? styles.selectText : styles.placeholder}
          numberOfLines={1}
        >
          {displayText}
        </Text>
        <Feather
          name="chevron-down"
          size={20}
          color={theme.mutedForeground}
        />
      </Pressable>

      <RNModal
        visible={modalVisible}
        transparent
        animationType="slide"
        onRequestClose={() => {
          setModalVisible(false);
          setIsFocused(false);
        }}
      >
        <Pressable
          style={styles.modalOverlay}
          onPress={() => {
            setModalVisible(false);
            setIsFocused(false);
          }}
        >
          <Pressable
            style={styles.modalContent}
            onPress={(e) => e.stopPropagation()}
          >
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>{label || 'Velg'}</Text>
              <Pressable
                onPress={() => {
                  setModalVisible(false);
                  setIsFocused(false);
                }}
                hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
              >
                <Feather name="x" size={24} color={theme.foreground} />
              </Pressable>
            </View>

            <FlatList
              data={options}
              keyExtractor={(item) => item.value}
              renderItem={({ item }) => {
                const isSelected = item.value === value;
                return (
                  <Pressable
                    style={[
                      styles.optionItem,
                      isSelected && styles.selectedOption,
                    ]}
                    onPress={() => handleSelect(item.value)}
                  >
                    <Text style={styles.optionText}>{item.label}</Text>
                    {isSelected && (
                      <Feather name="check" size={20} color={theme.primary} />
                    )}
                  </Pressable>
                );
              }}
            />
          </Pressable>
        </Pressable>
      </RNModal>
    </View>
  );
};
