import { Platform } from 'react-native';
import { EMAIL_NOTIFICATIONS_ENABLED, EMAILJS_CONFIG } from '../config/features';

let emailjs: any = null;

if (Platform.OS === 'web' && EMAIL_NOTIFICATIONS_ENABLED) {
  try {
    emailjs = require('@emailjs/browser');
  } catch {
    // @emailjs/browser not available
  }
}

let initialized = false;

/** Initialize EmailJS with the public key. Call once at app start (web only). */
export const initEmailService = () => {
  if (!emailjs || initialized) return;
  if (EMAILJS_CONFIG.publicKey === 'YOUR_PUBLIC_KEY') return; // not configured yet

  emailjs.init(EMAILJS_CONFIG.publicKey);
  initialized = true;
};

/**
 * Send a quiz reminder email.
 * Returns true if sent successfully, false otherwise.
 */
export const sendQuizReminder = async (
  email: string,
  language: 'de' | 'en',
): Promise<boolean> => {
  if (!emailjs || !initialized) return false;
  if (EMAILJS_CONFIG.serviceId === 'YOUR_SERVICE_ID') return false;

  const message =
    language === 'de'
      ? 'Zeit für dein tägliches Quiz! Öffne QuizBuddy und teste dein Wissen.'
      : 'Time for your daily quiz! Open QuizBuddy and test your knowledge.';

  try {
    await emailjs.send(EMAILJS_CONFIG.serviceId, EMAILJS_CONFIG.templateId, {
      to_email: email,
      message,
    });
    return true;
  } catch {
    return false;
  }
};

export const EmailService = { initEmailService, sendQuizReminder };
