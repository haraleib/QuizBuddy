/** Flip to false to hide the "Reset Statistics" button in the Summary screen. */
export const RESET_STATS_ENABLED = true;

/** Enable email reminders on web (requires EmailJS account). */
export const EMAIL_NOTIFICATIONS_ENABLED = true;

/**
 * EmailJS configuration — create a free account at https://www.emailjs.com
 * 1. Add an email service (Gmail, Outlook, etc.)
 * 2. Create an email template with variables: {{to_email}}, {{message}}
 * 3. Copy your Service ID, Template ID, and Public Key below
 */
export const EMAILJS_CONFIG = {
  serviceId: 'YOUR_SERVICE_ID',
  templateId: 'YOUR_TEMPLATE_ID',
  publicKey: 'YOUR_PUBLIC_KEY',
};
