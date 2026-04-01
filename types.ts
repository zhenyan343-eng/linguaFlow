export enum TranslationStatus {
  SUCCESS = 'Success',
  FAILED = 'Failed',
  PENDING = 'Pending'
}

export interface TranslationLog {
  id: string;
  sourceText: string;
  targetLanguage: string;
  model: string;
  status: TranslationStatus;
  timestamp: string;
  latency: number;
  tokens: number;
}

export interface GlossaryItem {
  id: string;
  term: string;
  definition: string;
  language: string;
}

export enum GeminiModel {
  FLASH = 'gemini-3-flash-preview',
  PRO = 'gemini-3-pro-preview',
}

export interface ChartData {
  name: string;
  value: number;
}

export interface DailyStat {
  day: string;
  requests: number;
  errors: number;
}
