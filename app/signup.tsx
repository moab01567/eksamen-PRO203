import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  Pressable,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { Feather } from '@expo/vector-icons';
import { useTheme } from '../hooks/useTheme';
import { createCommonStyles } from '../styles/commonStyles';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Checkbox } from '../components/ui/Checkbox';
import { DarkModeToggle } from '../components/shared/DarkModeToggle';

interface SignUpScreenProps {
  onSignUp: (name: string) => void;
}

export default function SignUpScreen({ onSignUp }: SignUpScreenProps) {
  const { theme, isDark } = useTheme();
  const commonStyles = createCommonStyles(theme);

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [acceptTerms, setAcceptTerms] = useState(false);

  const handleSubmit = () => {
    if (fullName && acceptTerms) {
      onSignUp(fullName);
    }
  };

  const isFormValid = fullName.length > 0 && acceptTerms;

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.card,
    },
    header: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingHorizontal: 16,
      paddingVertical: 12,
    },
    menuButton: {
      padding: 8,
      borderRadius: 12,
    },
    logoContainer: {
      alignItems: 'center',
      marginBottom: 32,
      marginTop: 16,
    },
    logoCircle: {
      width: 112,
      height: 112,
      borderRadius: 24,
      backgroundColor: theme.primary,
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: 16,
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
    title: {
      fontSize: 24,
      fontWeight: '600',
      color: theme.foreground,
      marginTop: 16,
      textAlign: 'center',
    },
    subtitle: {
      fontSize: 14,
      color: theme.mutedForeground,
      textAlign: 'center',
      marginTop: 8,
    },
    form: {
      gap: 16,
    },
    checkboxContainer: {
      paddingVertical: 8,
    },
    checkboxLabel: {
      flex: 1,
      fontSize: 14,
      color: theme.foreground,
    },
    footer: {
      alignItems: 'center',
      paddingTop: 16,
    },
    footerButton: {
      padding: 8,
      borderRadius: 8,
    },
    footerText: {
      fontSize: 14,
      color: theme.primary,
    },
  });

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <StatusBar style={isDark ? 'light' : 'dark'} />

      {/* Header */}
      <View style={styles.header}>
        <DarkModeToggle />
        <Pressable
          style={styles.menuButton}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <Feather name="menu" size={20} color={theme.foreground} />
        </Pressable>
      </View>

      {/* Content */}
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={[commonStyles.contentWrapper, { paddingBottom: 24 }]}
        >
          {/* Logo */}
          <View style={styles.logoContainer}>
            <View style={styles.logoCircle}>
              <Feather
                name="user"
                size={64}
                color={theme.primaryForeground}
                strokeWidth={1.5}
              />
            </View>
            <Text style={styles.title}>Barnehageappen</Text>
            <Text style={styles.subtitle}>Velkommen! Opprett en konto</Text>
          </View>

          {/* Form */}
          <View style={styles.form}>
            <Input
              label="Ditt navn *"
              value={fullName}
              onChangeText={setFullName}
              placeholder="Ola Nordmann"
              autoCapitalize="words"
              returnKeyType="next"
            />

            <Input
              label="E-post *"
              value={email}
              onChangeText={setEmail}
              placeholder="ola@example.com"
              keyboardType="email-address"
              autoCapitalize="none"
              returnKeyType="next"
            />

            <Input
              label="Telefon *"
              value={phone}
              onChangeText={setPhone}
              placeholder="+47 123 45 678"
              keyboardType="phone-pad"
              returnKeyType="next"
            />

            <Input
              label="Adresse + Postnr *"
              value={address}
              onChangeText={setAddress}
              placeholder="Eksempelveien 1, 0123 Oslo"
              returnKeyType="done"
            />

            {/* Terms Checkbox */}
            <View style={styles.checkboxContainer}>
              <Checkbox
                checked={acceptTerms}
                onCheckedChange={setAcceptTerms}
                label="Jeg aksepterer vilkårene og personvernreglene *"
              />
            </View>

            {/* Sign Up Button */}
            <Button
              variant="default"
              size="lg"
              disabled={!isFormValid}
              onPress={handleSubmit}
              style={{ marginTop: 8 }}
            >
              Opprett konto
            </Button>

            {/* Footer Link */}
            <View style={styles.footer}>
              <Pressable style={styles.footerButton}>
                <Text style={styles.footerText}>
                  Har du allerede en konto? Logg inn
                </Text>
              </Pressable>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
