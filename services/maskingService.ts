import { MaskingOptions } from '../types';

export const maskSensitiveData = (text: string, options: MaskingOptions): string => {
  let maskedText = text;

  // Mask Emails
  if (options.maskEmails) {
    const emailRegex = /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b/g;
    maskedText = maskedText.replace(emailRegex, '[EMAIL REDACTED]');
  }

  // Mask Phone Numbers (Generic & Thai formats)
  if (options.maskPhones) {
    // Matches 08x-xxx-xxxx, 02-xxx-xxxx, +66...
    const phoneRegex = /(\+66|0)\d{1,2}[-\s]?\d{3}[-\s]?\d{3,4}/g;
    maskedText = maskedText.replace(phoneRegex, '[PHONE REDACTED]');
  }

  // Mask Thai ID (13 digits)
  if (options.maskThaiID) {
    const thaiIDRegex = /\b\d{13}\b|\b\d{1}[-\s]\d{4}[-\s]\d{5}[-\s]\d{2}[-\s]\d{1}\b/g;
    maskedText = maskedText.replace(thaiIDRegex, '[ID REDACTED]');
  }

  return maskedText;
};