export interface Participant {
  id: string;
  name: string;
  present: boolean;
  isCustom?: boolean;
}

export interface ClubRole {
  id: string;
  number: number;
  emoji: string;
  title: string;
  description: string;
  isMandatory: boolean;
  category: 'obrigatoria' | 'opcional';
  theme: {
    bgLight: string;
    border: string;
    badgeBg: string;
    badgeText: string;
    accent: string;
    glow: string;
  };
}

export interface DrawResultItem {
  participant: Participant;
  role: ClubRole;
}

export interface SavedMeetingDraw {
  id: string;
  meetingDate: string; // e.g. "2026-08-19"
  bookTitle?: string;  // optional book title / tema do encontro
  notes?: string;      // optional observations
  createdAt: number;
  results: DrawResultItem[];
}
