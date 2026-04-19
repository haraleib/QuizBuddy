import React, { useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Button, Text, RadioButton, Surface } from 'react-native-paper';
import { Feather } from '@expo/vector-icons';
import { StorageService } from '../services/storage';
import { NotificationService } from '../services/notifications';
import { UserSettings } from '../types';
import { useResponsiveLayout } from '../utils/responsive';

const COUNTRIES = [
  { code: 'AT', label: 'Österreich' },
  { code: 'DE', label: 'Deutschland' },
  { code: 'CH', label: 'Schweiz' },
  { code: 'OTHER', label: 'Other / Andere' },
];

type Props = {
  onComplete: () => void;
};

export const OnboardingScreen = ({ onComplete }: Props) => {
  const { contentMaxWidth } = useResponsiveLayout();
  const [country, setCountry] = useState('AT');
  const [language, setLanguage] = useState<'de' | 'en'>('de');

  const finish = async () => {
    const settings: UserSettings = {
      dailyTarget: 3,
      reminderTimes: ['09:00', '13:00', '18:00'],
      country,
      language,
      regionBias: 'balanced',
    };
    await StorageService.setSettings(settings);
    await StorageService.setOnboardingComplete();
    await NotificationService.requestPermissions();
    await NotificationService.scheduleReminders(settings.reminderTimes, settings.language);
    onComplete();
  };

  const de = language === 'de';

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={[
        styles.container,
        contentMaxWidth ? { alignSelf: 'center', width: '100%', maxWidth: contentMaxWidth } : undefined,
      ]}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <View style={styles.iconContainer}>
          <Feather name="book-open" size={36} color="#FFFFFF" />
        </View>
        <Text variant="headlineLarge" style={styles.title}>QuizBuddy</Text>
        <Text variant="bodyLarge" style={styles.subtitle}>
          {de
            ? 'Verbessere dein Allgemeinwissen —\neine Frage nach der anderen.'
            : 'Improve your general knowledge —\none question at a time.'}
        </Text>
      </View>

      <Surface style={styles.card} elevation={1}>
        <View style={styles.sectionHeader}>
          <View style={[styles.sectionIconBg, { backgroundColor: '#FDF2F8' }]}>
            <Feather name="map-pin" size={16} color="#EC4899" />
          </View>
          <Text variant="titleSmall" style={styles.sectionTitle}>
            {de ? 'Dein Land' : 'Your Country'}
          </Text>
        </View>
        <RadioButton.Group onValueChange={setCountry} value={country}>
          {COUNTRIES.map((c) => (
            <RadioButton.Item key={c.code} label={c.label} value={c.code} style={styles.radioItem} />
          ))}
        </RadioButton.Group>
      </Surface>

      <Surface style={styles.card} elevation={1}>
        <View style={styles.sectionHeader}>
          <View style={[styles.sectionIconBg, { backgroundColor: '#F0FDF4' }]}>
            <Feather name="globe" size={16} color="#22C55E" />
          </View>
          <Text variant="titleSmall" style={styles.sectionTitle}>
            {de ? 'Sprache' : 'Language'}
          </Text>
        </View>
        <RadioButton.Group onValueChange={(val) => setLanguage(val as 'de' | 'en')} value={language}>
          <RadioButton.Item label="Deutsch" value="de" style={styles.radioItem} />
          <RadioButton.Item label="English" value="en" style={styles.radioItem} />
        </RadioButton.Group>
      </Surface>

      <Button
        mode="contained"
        onPress={finish}
        style={styles.button}
        contentStyle={styles.buttonContent}
        buttonColor="#1565C0"
        icon="arrow-right"
      >
        {de ? "Los geht's!" : "Let's go!"}
      </Button>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  scroll: { flex: 1, backgroundColor: '#F5F7FA' },
  container: { padding: 24, paddingTop: 60, paddingBottom: 40 },

  header: { alignItems: 'center', marginBottom: 32 },
  iconContainer: {
    width: 72, height: 72, borderRadius: 20,
    backgroundColor: '#1565C0',
    justifyContent: 'center', alignItems: 'center',
    marginBottom: 16,
  },
  title: { fontWeight: '800', color: '#1A1C1E', letterSpacing: -1 },
  subtitle: { textAlign: 'center', color: '#78909C', marginTop: 8, lineHeight: 24 },

  card: {
    borderRadius: 16,
    padding: 16,
    marginBottom: 14,
    backgroundColor: '#FFFFFF',
  },
  sectionHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  sectionIconBg: {
    width: 32, height: 32, borderRadius: 8,
    justifyContent: 'center', alignItems: 'center',
  },
  sectionTitle: { marginLeft: 10, color: '#1A1C1E', fontWeight: '600' },
  radioItem: { paddingVertical: 2 },

  button: { marginTop: 8, borderRadius: 12 },
  buttonContent: { paddingVertical: 6 },
});
