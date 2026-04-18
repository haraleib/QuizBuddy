import React, { useEffect, useState } from 'react';
import { View, StyleSheet, ScrollView, Alert } from 'react-native';
import { Card, Text, TextInput, Button, RadioButton, Divider } from 'react-native-paper';
import { Feather } from '@expo/vector-icons';
import { StorageService } from '../services/storage';
import { SharingService } from '../services/sharing';
import { UserSettings, RegionBias } from '../types';
import { NotificationService } from '../services/notifications';
import { useResponsiveLayout } from '../utils/responsive';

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
  const { contentMaxWidth } = useResponsiveLayout();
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
    const parsed = rawTimes.split(',').map((x) => x.trim()).filter((x) => timeRegex.test(x));

    if (!parsed.length) {
      Alert.alert(
        de ? 'Fehler' : 'Error',
        de ? 'Bitte mindestens eine gültige Zeit eingeben (HH:MM).' : 'Please enter at least one valid time (HH:MM).',
      );
      return;
    }

    const dailyTarget = Math.max(1, Math.min(20, settings.dailyTarget));
    const newSettings: UserSettings = { ...settings, dailyTarget, reminderTimes: parsed };

    setSettings(newSettings);
    await StorageService.setSettings(newSettings);
    await NotificationService.scheduleReminders(newSettings.reminderTimes, newSettings.language);

    Alert.alert(de ? 'Gespeichert' : 'Saved', de ? 'Einstellungen gespeichert.' : 'Settings saved.');
  };

  const handleInvite = () => {
    SharingService.inviteFriends(settings.language);
  };

  const handleInviteWhatsApp = () => {
    SharingService.inviteFriends(settings.language, true);
  };

  return (
    <ScrollView style={styles.scroll} contentContainerStyle={[styles.container, contentMaxWidth ? { alignSelf: 'center', width: '100%', maxWidth: contentMaxWidth } : undefined]}>
      <Text variant="headlineSmall" style={styles.pageTitle}>
        {de ? 'Einstellungen' : 'Settings'}
      </Text>

      {/* Daily Target */}
      <Card style={styles.card}>
        <Card.Content>
          <View style={styles.sectionHeader}>
            <Feather name="target" size={18} color="#1565C0" />
            <Text variant="titleSmall" style={styles.sectionTitle}>
              {de ? 'Tägliches Ziel' : 'Daily Goal'}
            </Text>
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
          />
        </Card.Content>
      </Card>

      {/* Notification Times */}
      <Card style={styles.card}>
        <Card.Content>
          <View style={styles.sectionHeader}>
            <Feather name="bell" size={18} color="#1565C0" />
            <Text variant="titleSmall" style={styles.sectionTitle}>
              {de ? 'Benachrichtigungen' : 'Notifications'}
            </Text>
          </View>
          <TextInput
            label={de ? 'Zeiten (z.B. 09:00, 13:00, 18:00)' : 'Times (e.g. 09:00, 13:00, 18:00)'}
            value={rawTimes}
            onChangeText={setRawTimes}
            mode="outlined"
            maxLength={100}
            style={styles.input}
          />
        </Card.Content>
      </Card>

      {/* Language */}
      <Card style={styles.card}>
        <Card.Content>
          <View style={styles.sectionHeader}>
            <Feather name="globe" size={18} color="#1565C0" />
            <Text variant="titleSmall" style={styles.sectionTitle}>
              {de ? 'Sprache' : 'Language'}
            </Text>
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
            <Text variant="titleSmall" style={styles.sectionTitle}>
              {de ? 'Land' : 'Country'}
            </Text>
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
            <Text variant="titleSmall" style={styles.sectionTitle}>
              {de ? 'Fragenmix' : 'Question Mix'}
            </Text>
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

      <Button mode="contained" onPress={save} style={styles.saveButton} buttonColor="#1565C0">
        {de ? 'Speichern' : 'Save'}
      </Button>

      <Divider style={styles.divider} />

      {/* Invite Friends */}
      <Card style={styles.card}>
        <Card.Content>
          <View style={styles.sectionHeader}>
            <Feather name="users" size={18} color="#26A69A" />
            <Text variant="titleSmall" style={[styles.sectionTitle, { color: '#26A69A' }]}>
              {de ? 'Freunde einladen' : 'Invite Friends'}
            </Text>
          </View>
          <Text variant="bodySmall" style={styles.inviteSubtitle}>
            {de
              ? 'Teile QuizBuddy mit Freunden und lernt zusammen!'
              : 'Share QuizBuddy with friends and learn together!'}
          </Text>
          <View style={styles.inviteRow}>
            <Button
              mode="outlined"
              icon="share-variant"
              onPress={handleInvite}
              style={styles.inviteButton}
              textColor="#26A69A"
            >
              {de ? 'Teilen' : 'Share'}
            </Button>
            <Button
              mode="contained"
              icon="whatsapp"
              onPress={handleInviteWhatsApp}
              style={styles.inviteButton}
              buttonColor="#25D366"
              textColor="#FFFFFF"
            >
              WhatsApp
            </Button>
          </View>
        </Card.Content>
      </Card>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  scroll: { flex: 1, backgroundColor: '#F5F7FA' },
  container: { padding: 16, paddingTop: 24, paddingBottom: 32 },
  pageTitle: { textAlign: 'center', marginBottom: 16, color: '#1565C0' },
  card: { marginBottom: 12, borderRadius: 12 },
  sectionHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  sectionTitle: { marginLeft: 8, color: '#1565C0', fontWeight: '600' },
  input: { marginTop: 4, backgroundColor: '#FFFFFF' },
  saveButton: { marginTop: 16, paddingVertical: 6, borderRadius: 8 },
  divider: { marginVertical: 20 },
  inviteSubtitle: { color: '#78909C', marginBottom: 12 },
  inviteRow: { flexDirection: 'row', gap: 12 },
  inviteButton: { flex: 1, borderRadius: 8 },
});
