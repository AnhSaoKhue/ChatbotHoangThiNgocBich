export interface GroundingSource {
  title: string;
  uri: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
  category?: string;
  legalCitations?: string[];
  groundingSources?: GroundingSource[];
  audioUrl?: string;
}

export interface AdvisoryCategory {
  id: string;
  title: string;
  shortTitle: string;
  icon: string;
  description: string;
  suggestedQuestions: string[];
}

export interface LegalDocument {
  id: string;
  number: string;
  issuingAuthority: string;
  date: string;
  title: string;
  summary: string;
  keyPoints?: string[];
}

export interface AdministrativeTemplate {
  id: string;
  name: string;
  type: 'cong_van' | 'thong_bao' | 'bien_ban' | 'to_trinh' | 'ke_hoach';
  standard: string;
  description: string;
  sampleContent: string;
}

export interface VoiceSettings {
  rate: number;
  pitch: number;
  volume: number;
  autoSpeak: boolean;
  voiceName: string;
}

export interface PrincipalProfile {
  name: string;
  title: string;
  school: string;
  location: string;
  hotline: string;
  experience: string;
  avatarUrl: string;
  backupPassword: string;
  marqueeText: string;
}
