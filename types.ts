export interface FileData {
  file: File;
  name: string;
  size: number;
  type: string;
}

export enum ProcessingStep {
  IDLE = 'IDLE',
  EXTRACTING = 'EXTRACTING',
  MASKING = 'MASKING',
  ENCRYPTING = 'ENCRYPTING',
  COMPLETED = 'COMPLETED',
  ERROR = 'ERROR'
}

export interface MaskingOptions {
  maskEmails: boolean;
  maskPhones: boolean;
  maskThaiID: boolean;
}

export interface ProcessedResult {
  originalText: string;
  maskedText: string;
  encryptedData: string; // Base64 ciphertext
  fileName: string;
}

// Global declarations for CDN libraries
declare global {
  interface Window {
    pdfjsLib: any;
    CryptoJS: any;
  }
}