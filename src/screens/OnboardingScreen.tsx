import React, { useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Button, Text, RadioButton } from 'react-native-paper';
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

  return (
    <ScrollView style={styles.scroll} contentContainerStyle={[styles.container, contentMaxWidth ? { alignSelf: 'center', width: '100%', maxWidth: contentMaxWidth } : undefined]}>
      <View style={styles.header}>
        <Feather name="book-open" size={56} color="#1565C0" />
        <Text variant="headlineLarge" style={styles.title}>QuizBuddy</Text>
        <Text variant="bodyLarge" style={styles.subtitle}>
          {language === 'de'
            ? 'Verbessere dein Allgemeinwissen — eine Frage nach der anderen.'
            : 'Improve your general knowledge — one question at a time.'}
        </Text>
      </View>

      <View style={styles.section}>
        <Text variant="titleSmall" style={styles.sectionTitle}>
          {language === 'de' ? 'Dein Land' : 'Your Country'}
        </Text>
        <RadioButton.Group onValueChange={setCountry} value={country}>
          {COUNTRIES.map((c) => (
            <RadioButton.Item key={c.code} label={c.label} value={c.code} />
          ))}
        </RadioButton.Group>
      </View>

      <View style={styles.section}>
        <Text variant="titleSmall" style={styles.sectionTitle}>
          {language === 'de' ? 'Sprache' : 'Language'}
        </Text>
        <RadioButton.Group onValueChange={(val) => setLanguage(val as 'de' | 'en')} value={language}>
          <RadioButton.Item label="Deutsch" value="de" />
          <RadioButton.Item label="English" value="en" />
        </RadioButton.Group>
      </View>

      <Button mode="contained" onPress={finish} style={styles.button} buttonColor="#1565C0">
        {language === 'de' ? "Los geht's!" : "Let's go!"}
      </Button>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  scroll: { flex: 1, backgroundColor: '#F5F7FA' },
  container: { padding: 24, paddingTop: 60, paddingBottom: 40 },
  header: { alignItems: 'center', marginBottom: 32 },
  title: { fontWeight: 'bold', color: '#1565C0', marginTop: 12 },
  subtitle: { textAlign: 'center', color: '#546E7A', marginTop: 8, lineHeight: 22 },
  section: { backgroundColor: '#FFFFFF', borderRadius: 12, padding: 16, marginBottom: 16, elevation: 2 },
  sectionTitle: { color: '#1565C0', marginBottom: 8, fontWeight: '600' },
  button: { marginTop: 16, paddingVertical: 6, borderRadius: 8 },
});
