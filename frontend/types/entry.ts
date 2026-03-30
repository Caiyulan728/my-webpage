export interface AICompanionPayload {
  summary: string;
  supportiveMessage: string;
  suggestions: string[];
}

export interface EntryCardItem {
  id: number;
  title: string;
  content: string;
  excerpt: string;
  createdAt: string;
  primaryEmotion: string;
  tags: string[];
  cameraSnapshotUrl: string | null;
  emotionMetrics: EmotionMetrics;
  aiResponse: AICompanionPayload | null;
}

export interface EntryCreatePayload {
  title: string;
  content: string;
  tags: string[];
  cameraSnapshotUrl?: string | null;
}

export interface TimelineFilters {
  emotion?: string;
  month?: string;
  q?: string;
}
