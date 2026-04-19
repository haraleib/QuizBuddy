export type AnswerOption = {
  id: string;
  text: string;
};

export type Question = {
  id: string;
  category: string;
  question: string;
  choices: AnswerOption[];
  answerId: string;
  region?: string; // e.g. 'AT', 'DE', 'CH', 'global'
};

export type StatsEntry = {
  questionId: string;
  answeredAt: string; // ISO
  correct: boolean;
};

export type RegionBias = 'regional' | 'balanced' | 'global';

export type UserSettings = {
  dailyTarget: number;
  reminderTimes: string[]; // HH:mm
  country: string; // ISO country code e.g. 'AT', 'DE'
  language: 'de' | 'en';
  regionBias: RegionBias;
  email?: string; // optional — used for web email reminders via EmailJS
  emailReminders?: boolean; // whether email reminders are enabled (web only)
};

export type OnboardingStatus = {
  completed: boolean;
  version: number; // bump to re-trigger onboarding after major changes
};
