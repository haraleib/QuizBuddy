import React, { useEffect, useState } from 'react';
import { View, StyleSheet, ScrollView, Alert } from 'react-native';
import { Card, Title, TextInput, Button, Text, RadioButton, Divider } from 'react-native-paper';
import { Feather } from '@expo/vector-icons';
import { StorageService } from '../services/storage';
import { UserSettings, RegionBias } from '../types';
import { NotificationService } from '../services/notifications';

const COUNTRIES = [
  { code: 'AT', label: 'Österreich' },
  { code: 'DE', label: 'Deutschland' },
  { code: 'CH', label: 'Schweiz' },
  { code: 'OTHER', label: 'Other / Andere' },
];

const REGION_OPTIONS: { value: RegionBias; labelDe: string; labelEn: string }[] = [
  { value: 'regional', labelDe: 'Mehr regional', labelEn: 'More regional' },
  { value: 'balanced', labelDe: 'Ausgewogen', labelEn: 'Balanced' },
  { value: 'global', labelDe: 'Mehr global', labelEn: 'More global' },
];

export const SettingsScreen = () => {
  const [settings, setSettings] = useState<UserSettings>({
    dailyTarget: 3, reminderTimes: ['09:00', '13:00', '18:00'],
    country: 'AT', language: 'de', regionBias: 'balanced',
  });
  const [rawTimes, setRawTimes] = useState(settings.reminderTimes.join(', '));

  useEffect(() => {
    (async () => {
      const loaded = await StorageService.getSettings();
      setSettings(loaded);
      setRawTimes(loaded.reminderTimes.join(', '));
    })();
  }, []);

  const de = settings.language === 'de';

  const save = async () => {
    const timeRegex = /^([01]\d|2[0-3]):[0-5]\d$/;
    const parsed = rawTimes
      .split(',')
      .map((x) => x.trim())
      .filter((x) => timeRegex.test(x));

    if (!parsed.length) {
      Alert.alert(
        de ? 'Fehler' : 'Error',
        de ? 'Bitte mindestens eine gültige Zeit eingeben (HH:MM).' : 'Please enter at least one valid time (HH:MM).'
      );
      return;
    }

    const dailyTarget = Math.max(1, Math.min(20, settings.dailyTarget));

    const newSettings: UserSettings = {
      ...settings,
      dailyTarget,
      reminderTimes: parsed,
    };

    setSettings(newSettings);
    await StorageService.setSettings(newSettings);
    await NotificationService.scheduleReminders(newSettings.reminderTimes, newSettings.language);

    Alert.alert(
      de ? 'Gespeichert' : 'Saved',
      de ? 'Einstellungen gespeichert.' : 'Settings saved.'
    );
  };

  return (
    <ScrollView style={styles.scroll} contentContainerStyle={styles.container}>
      <Title style={styles.pageTitle}>{de ? 'Einstellungen' : 'Settings'}</Title>

      {/* Daily Target */}
      <Card style={styles.card}>
        <Card.Content>
          <View style={styles.sectionHeader}>
            <Feather name="target" size={18} color="#1565C0" />
            <Text style={styles.sectionTitle}>{de ? 'Tägliches Ziel' : 'Daily Goal'}</Text>
          </View>
          <TextInput
            label={de ? 'Fragen pro Tag' : 'Questions per day'}
            value={String(settings.dailyTarget)}
            onChangeText={(text) => {
              const num = parseInt(text.replace(/[^0-9]/g, ''), 10);
              setSettings({ ...settings, dailyTarget: isNaN(num) ? 1 : Math.max(1, Math.min(20, num)) });
            }}
            keyboardType="numeric"
            mode="outlined"
            style={styles.input}
            outlineColor="#B0BEC5"
            activeOutlineColor="#1565C0"
          />
        </Card.Content>
      </Card>

      {/* Notification Times */}
      <Card style={styles.card}>
        <Card.Content>
          <View style={styles.sectionHeader}>
            <Feather name="bell" size={18} color="#1565C0" />
            <Text style={styles.sectionTitle}>{de ? 'Benachrichtigungen' : 'Notifications'}</Text>
          </View>
          <TextInput
            label={de ? 'Zeiten (z.B. 09:00, 13:00, 18:00)' : 'Times (e.g. 09:00, 13:00, 18:00)'}
            value={rawTimes}
            onChangeText={setRawTimes}
            mode="outlined"
            maxLength={100}
            style={styles.input}
            outlineColor="#B0BEC5"
            activeOutlineColor="#1565C0"
          />
        </Card.Content>
      </Card>

      {/* Language */}
      <Card style={styles.card}>
        <Card.Content>
          <View style={styles.sectionHeader}>
            <Feather name="globe" size={18} color="#1565C0" />
            <Text style={styles.sectionTitle}>{de ? 'Sprache' : 'Language'}</Text>
          </View>
          <RadioButton.Group
            onValueChange={(val) => setSettings({ ...settings, language: val as 'de' | 'en' })}
            value={settings.language}
          >
            <RadioButton.Item label="Deutsch" value="de" />
            <RadioButton.Item label="English" value="en" />
          </RadioButton.Group>
        </Card.Content>
      </Card>

      {/* Country */}
      <Card style={styles.card}>
        <Card.Content>
          <View style={styles.sectionHeader}>
            <Feather name="map-pin" size={18} color="#1565C0" />
            <Text style={styles.sectionTitle}>{de ? 'Land' : 'Country'}</Text>
          </View>
          <RadioButton.Group
            onValueChange={(val) => setSettings({ ...settings, country: val })}
            value={settings.country}
          >
            {COUNTRIES.map((c) => (
              <RadioButton.Item key={c.code} label={c.label} value={c.code} />
            ))}
          </RadioButton.Group>
        </Card.Content>
      </Card>

      {/* Region Bias */}
      <Card style={styles.card}>
        <Card.Content>
          <View style={styles.sectionHeader}>
            <Feather name="sliders" size={18} color="#1565C0" />
            <Text style={styles.sectionTitle}>{de ? 'Fragenmix' : 'Question Mix'}</Text>
          </View>
          <RadioButton.Group
            onValueChange={(val) => setSettings({ ...settings, regionBias: val as RegionBias })}
            value={settings.regionBias}
          >
            {REGION_OPTIONS.map((opt) => (
              <RadioButton.Item key={opt.value} label={de ? opt.labelDe : opt.labelEn} value={opt.value} />
            ))}
          </RadioButton.Group>
        </Card.Content>
      </Card>

      <Button mode="contained" onPress={save} style={styles.saveButton} labelStyle={styles.saveLabel}>
        {de ? 'Speichern' : 'Save'}
      </Button>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
    backgroundColor: '#F5F7FA',
  },
  container: {
    padding: 16,
    paddingTop: 24,
    paddingBottom: 32,
  },
  pageTitle: {
    textAlign: 'center',
    marginBottom: 16,
    color: '#1565C0',
    fontSize: 22,
  },
  card: {
    marginBottom: 12,
    borderRadius: 12,
    elevation: 2,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1565C0',
    marginLeft: 8,
  },
  input: {
    marginTop: 4,
    backgroundColor: '#FFFFFF',
  },
  saveButton: {
    marginTop: 16,
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: '#1565C0',
  },
  saveLabel: {
    fontSize: 16,
  },
});
