export enum MethodType {
  THAI_ASTROLOGY = 'THAI_ASTROLOGY',
  WESTERN_ASTROLOGY = 'WESTERN_ASTROLOGY',
  TAROT = 'TAROT',
  PALMISTRY = 'PALMISTRY', // Requires Image
  FACE_READING = 'FACE_READING', // Requires Image
  NUMEROLOGY = 'NUMEROLOGY',
  DREAM_INTERPRETATION = 'DREAM_INTERPRETATION'
}

export interface FortuneMethod {
  id: MethodType;
  title: string;
  description: string;
  icon: React.ReactNode;
  requiresImage: boolean;
}

export interface UserInputData {
  name?: string;
  birthDate?: string; // ISO string
  birthTime?: string;
  birthPlace?: string;
  gender?: string;
  question?: string;
  selectedCards?: string[]; // For Tarot
  phoneNumber?: string; // For Numerology
  dreamContent?: string;
  imageData?: string; // Base64 string for Palmistry/Face
}

export interface PredictionResult {
  rawText: string;
  summary: string;
  love: string;
  work: string;
  finance: string;
  health: string;
  luckyNumbers?: string[];
  luckyColors?: string[];
}