import React, { useEffect, useState } from 'react';
import { View, StyleSheet, ScrollView, Alert, Platform } from 'react-native';
import { Text, TextInput, Button, RadioButton, Surface, Divider, Chip, Switch } from 'react-native-paper';
import { TimePickerModal } from 'react-native-paper-dates';
import { Feather } from '@expo/vector-icons';
import { StorageService } from '../services/storage';
import { SharingService } from '../services/sharing';
import { UserSettings, RegionBias } from '../types';
import { NotificationService } from '../services/notifications';
import { useResponsiveLayout } from '../utils/responsive';
import { EMAIL_NOTIFICATIONS_ENABLED } from '../config/features';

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
  const [timePickerVisible, setTimePickerVisible] = useState(false);

  useEffect(() => {
    (async () => {
      const loaded = await StorageService.getSettings();
      setSettings(loaded);
    })();
  }, []);

  const de = settings.language === 'de';

  const addTime = (hours: number, minutes: number) => {
    const hh = String(hours).padStart(2, '0');
    const mm = String(minutes).padStart(2, '0');
    const time = `${hh}:${mm}`;
    if (!settings.reminderTimes.includes(time)) {
      const sorted = [...settings.reminderTimes, time].sort();
      setSettings({ ...settings, reminderTimes: sorted });
    }
    setTimePickerVisible(false);
  };

  const removeTime = (time: string) => {
    setSettings({ ...settings, reminderTimes: settings.reminderTimes.filter((t) => t !== time) });
  };

  const save = async () => {
    if (!settings.reminderTimes.length) {
      Alert.alert(
        de ? 'Fehler' : 'Error',
        de ? 'Bitte mindestens eine Benachrichtigungszeit hinzufügen.' : 'Please add at least one notification time.',
      );
      return;
    }

    const dailyTarget = Math.max(1, Math.min(20, settings.dailyTarget));
    const newSettings: UserSettings = { ...settings, dailyTarget };

    setSettings(newSettings);
    await StorageService.setSettings(newSettings);
    await NotificationService.scheduleReminders(newSettings.reminderTimes, newSettings.language);

    Alert.alert(de ? 'Gespeichert' : 'Saved', de ? 'Einstellungen gespeichert.' : 'Settings saved.');
  };

  const handleInvite = () => SharingService.inviteFriends(settings.language);
  const handleInviteWhatsApp = () => SharingService.inviteFriends(settings.language, true);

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
        <Text variant="headlineMedium" style={styles.pageTitle}>
          {de ? 'Einstellungen' : 'Settings'}
        </Text>
      </View>

      {/* Daily Target */}
      <Surface style={styles.card} elevation={1}>
        <View style={styles.sectionHeader}>
          <View style={[styles.sectionIconBg, { backgroundColor: '#EFF6FF' }]}>
            <Feather name="target" size={16} color="#1565C0" />
          </View>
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
          outlineStyle={styles.inputOutline}
        />
      </Surface>

      {/* Notification Times */}
      <Surface style={styles.card} elevation={1}>
        <View style={styles.sectionHeader}>
          <View style={[styles.sectionIconBg, { backgroundColor: '#FFF7ED' }]}>
            <Feather name="bell" size={16} color="#F59E0B" />
          </View>
          <Text variant="titleSmall" style={styles.sectionTitle}>
            {de ? 'Benachrichtigungen' : 'Notifications'}
          </Text>
        </View>
        <View style={styles.chipRow}>
          {settings.reminderTimes.map((time) => (
            <Chip
              key={time}
              onClose={() => removeTime(time)}
              style={styles.timeChip}
              textStyle={styles.timeChipText}
            >
              {time}
            </Chip>
          ))}
          <Chip
            icon="plus"
            onPress={() => setTimePickerVisible(true)}
            style={styles.addTimeChip}
            textStyle={styles.addTimeChipText}
          >
            {de ? 'Zeit' : 'Add'}
          </Chip>
        </View>
        <TimePickerModal
          visible={timePickerVisible}
          onDismiss={() => setTimePickerVisible(false)}
          onConfirm={({ hours, minutes }) => addTime(hours, minutes)}
          label={de ? 'Zeit wählen' : 'Pick a time'}
          cancelLabel={de ? 'Abbrechen' : 'Cancel'}
          confirmLabel={de ? 'OK' : 'OK'}
          use24HourClock
        />
      </Surface>

      {/* Language */}
      <Surface style={styles.card} elevation={1}>
        <View style={styles.sectionHeader}>
          <View style={[styles.sectionIconBg, { backgroundColor: '#F0FDF4' }]}>
            <Feather name="globe" size={16} color="#22C55E" />
          </View>
          <Text variant="titleSmall" style={styles.sectionTitle}>
            {de ? 'Sprache' : 'Language'}
          </Text>
        </View>
        <RadioButton.Group
          onValueChange={(val) => setSettings({ ...settings, language: val as 'de' | 'en' })}
          value={settings.language}
        >
          <RadioButton.Item label="Deutsch" value="de" style={styles.radioItem} />
          <RadioButton.Item label="English" value="en" style={styles.radioItem} />
        </RadioButton.Group>
      </Surface>

      {/* Country */}
      <Surface style={styles.card} elevation={1}>
        <View style={styles.sectionHeader}>
          <View style={[styles.sectionIconBg, { backgroundColor: '#FDF2F8' }]}>
            <Feather name="map-pin" size={16} color="#EC4899" />
          </View>
          <Text variant="titleSmall" style={styles.sectionTitle}>
            {de ? 'Land' : 'Country'}
          </Text>
        </View>
        <RadioButton.Group
          onValueChange={(val) => setSettings({ ...settings, country: val })}
          value={settings.country}
        >
          {COUNTRIES.map((c) => (
            <RadioButton.Item key={c.code} label={c.label} value={c.code} style={styles.radioItem} />
          ))}
        </RadioButton.Group>
      </Surface>

      {/* Region Bias */}
      <Surface style={styles.card} elevation={1}>
        <View style={styles.sectionHeader}>
          <View style={[styles.sectionIconBg, { backgroundColor: '#F5F3FF' }]}>
            <Feather name="sliders" size={16} color="#8B5CF6" />
          </View>
          <Text variant="titleSmall" style={styles.sectionTitle}>
            {de ? 'Fragenmix' : 'Question Mix'}
          </Text>
        </View>
        <RadioButton.Group
          onValueChange={(val) => setSettings({ ...settings, regionBias: val as RegionBias })}
          value={settings.regionBias}
        >
          {REGION_OPTIONS.map((opt) => (
            <RadioButton.Item key={opt.value} label={de ? opt.labelDe : opt.labelEn} value={opt.value} style={styles.radioItem} />
          ))}
        </RadioButton.Group>
      </Surface>

      {/* Email Reminders (Web only) */}
      {Platform.OS === 'web' && EMAIL_NOTIFICATIONS_ENABLED && (
        <Surface style={styles.card} elevation={1}>
          <View style={styles.sectionHeader}>
            <View style={[styles.sectionIconBg, { backgroundColor: '#EFF6FF' }]}>
              <Feather name="mail" size={16} color="#1565C0" />
            </View>
            <Text variant="titleSmall" style={styles.sectionTitle}>
              {de ? 'E-Mail Erinnerungen' : 'Email Reminders'}
            </Text>
          </View>
          <Text variant="bodySmall" style={styles.emailHint}>
            {de
              ? 'Erhalte Quiz-Erinnerungen per E-Mail (da Browser-Benachrichtigungen begrenzt sind).'
              : 'Get quiz reminders via email (since browser notifications are limited).'}
          </Text>
          <View style={styles.switchRow}>
            <Text variant="bodyMedium" style={styles.switchLabel}>
              {de ? 'Aktiviert' : 'Enabled'}
            </Text>
            <Switch
              value={settings.emailReminders ?? false}
              onValueChange={(val) => setSettings({ ...settings, emailReminders: val })}
            />
          </View>
          {settings.emailReminders && (
            <TextInput
              label={de ? 'E-Mail-Adresse' : 'Email address'}
              value={settings.email ?? ''}
              onChangeText={(text) => setSettings({ ...settings, email: text.trim() })}
              keyboardType="email-address"
              autoCapitalize="none"
              mode="outlined"
              style={styles.input}
              outlineStyle={styles.inputOutline}
            />
          )}
        </Surface>
      )}

      <Button
        mode="contained"
        onPress={save}
        style={styles.saveButton}
        contentStyle={styles.saveButtonContent}
        buttonColor="#1565C0"
      >
        {de ? 'Speichern' : 'Save'}
      </Button>

      <Divider style={styles.divider} />

      {/* Invite Friends */}
      <Surface style={styles.inviteCard} elevation={1}>
        <View style={styles.sectionHeader}>
          <View style={[styles.sectionIconBg, { backgroundColor: '#F0FDFA' }]}>
            <Feather name="users" size={16} color="#26A69A" />
          </View>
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
      </Surface>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  scroll: { flex: 1, backgroundColor: '#F5F7FA' },
  container: { padding: 20, paddingTop: 16, paddingBottom: 40 },

  header: { marginBottom: 20 },
  pageTitle: { color: '#1A1C1E', fontWeight: '700', letterSpacing: -0.5 },

  card: {
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    backgroundColor: '#FFFFFF',
  },
  sectionHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  sectionIconBg: {
    width: 32, height: 32, borderRadius: 8,
    justifyContent: 'center', alignItems: 'center',
  },
  sectionTitle: { marginLeft: 10, color: '#1A1C1E', fontWeight: '600' },
  input: { backgroundColor: '#FAFBFC' },
  inputOutline: { borderRadius: 10, borderColor: '#E0E3E8' },
  radioItem: { paddingVertical: 2 },

  chipRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  timeChip: { backgroundColor: '#EFF6FF' },
  timeChipText: { color: '#1565C0' },
  addTimeChip: { backgroundColor: '#F0FDF4' },
  addTimeChipText: { color: '#22C55E' },

  emailHint: { color: '#78909C', marginBottom: 12 },
  switchRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 },
  switchLabel: { color: '#1A1C1E' },

  saveButton: { marginTop: 8, borderRadius: 12 },
  saveButtonContent: { paddingVertical: 4 },
  divider: { marginVertical: 20, backgroundColor: '#E8EDF2' },

  inviteCard: {
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    backgroundColor: '#FFFFFF',
  },
  inviteSubtitle: { color: '#78909C', marginBottom: 14 },
  inviteRow: { flexDirection: 'row', gap: 10 },
  inviteButton: { flex: 1, borderRadius: 12 },
});
